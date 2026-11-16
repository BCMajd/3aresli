/* ==========================================================================
   3aresli — logique de la page d’administration
   --------------------------------------------------------------------------
   La sécurité réelle est assurée par Supabase (RLS + RPC). Cette page ne fait
   que vérifier la session, appeler admin_dashboard() et proposer deux actions
   de modération journalisées. Elle n’affiche jamais de données sans appel
   serveur réussi.
   ========================================================================== */

(function () {
  "use strict";

  var CONFIG = window.THREE_ARESLI_CONFIG || {};
  var SB = window.ThreeAresliSupabase;
  var Data = window.ThreeAresliSupabaseData;

  var els = {};
  var authForm = null;
  var loginButton = null;
  var busy = false;

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function setVisible(node, visible) {
    if (node) {
      node.hidden = !visible;
    }
  }

  function setFeedback(node, message, type) {
    if (!node) {
      return;
    }
    node.textContent = message || "";
    node.className =
      "form-feedback" + (type ? " form-feedback--" + type : "");
    node.hidden = !message;
  }

  function clearChildren(node) {
    if (node) {
      node.textContent = "";
    }
  }

  function textCell(value, className) {
    var cell = document.createElement("td");
    if (className) {
      cell.className = className;
    }
    cell.textContent = value === undefined || value === null || value === "" ? "—" : String(value);
    return cell;
  }

  function formatDate(value) {
    if (!value) {
      return "—";
    }
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(date);
  }

  function formatDateTime(value) {
    if (!value) {
      return "—";
    }
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  }

  function statusBadge(value) {
    var map = {
      pending: { label: "En attente", className: "status--waiting" },
      accepted: { label: "Acceptée", className: "status--accepted" },
      rejected: { label: "Refusée", className: "status--refused" },
      cancelled: { label: "Annulée", className: "status--cancelled" },
      published: { label: "Publié", className: "status--accepted" },
      draft: { label: "Brouillon", className: "status--waiting" },
      deleted: { label: "Supprimé", className: "status--cancelled" },
      true: { label: "Publié", className: "status--accepted" },
      false: { label: "Non publié", className: "status--waiting" }
    };
    var item = map[String(value)] || {
      label: String(value || "Inconnu"),
      className: "status--waiting"
    };
    var badge = document.createElement("span");
    badge.className = "status " + item.className;
    badge.textContent = item.label;
    return badge;
  }

  function actionButton(label, attributes) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn--outline btn--sm";
    button.textContent = label;
    Object.keys(attributes || {}).forEach(function (key) {
      button.setAttribute(key, attributes[key]);
    });
    return button;
  }

  function showConfig() {
    setVisible(els.config, true);
    setVisible(els.login, false);
    setVisible(els.app, false);
    setVisible(els.logout, false);
  }

  function showLogin(message, type) {
    setVisible(els.config, false);
    setVisible(els.login, true);
    setVisible(els.app, false);
    setVisible(els.logout, false);
    setFeedback(els.feedback, message || "", type || "");
    if (authForm) {
      authForm.elements.password.value = "";
    }
  }

  function showApp() {
    setVisible(els.config, false);
    setVisible(els.login, false);
    setVisible(els.app, true);
    setVisible(els.logout, true);
    setFeedback(els.feedback, "", "");
  }

  function ready() {
    return Boolean(SB && Data);
  }

  function describeError(error) {
    if (!error) {
      return "Une erreur inconnue est survenue.";
    }
    if (error.status === 401) {
      return "La session a expiré. Reconnectez-vous.";
    }
    if (error.status === 403) {
      return "Ce compte n’a pas les droits d’administration.";
    }
    return error.message || "Impossible de contacter Supabase.";
  }

  function renderCounts(counts) {
    Object.keys(counts || {}).forEach(function (key) {
      var node = document.querySelector('[data-admin-stat="' + key + '"]');
      if (node) {
        node.textContent = String(counts[key] === null || counts[key] === undefined ? 0 : counts[key]);
      }
    });
  }

  function renderBookings(rows) {
    var body = els.bookings;
    clearChildren(body);
    var list = Array.isArray(rows) ? rows : [];
    setVisible(els.bookingsEmpty, !list.length);
    list.forEach(function (booking) {
      var tr = document.createElement("tr");
      tr.appendChild(textCell(booking.reference, "admin-table__mono"));
      tr.appendChild(textCell(booking.service_title));
      tr.appendChild(textCell(booking.provider_name));
      tr.appendChild(textCell(booking.client_name));
      var date = document.createElement("td");
      date.textContent = formatDate(booking.event_date);
      tr.appendChild(date);
      var status = document.createElement("td");
      status.appendChild(statusBadge(booking.status));
      tr.appendChild(status);
      body.appendChild(tr);
    });
  }

  function renderProviders(rows) {
    var body = els.providers;
    clearChildren(body);
    var list = Array.isArray(rows) ? rows : [];
    setVisible(els.providersEmpty, !list.length);
    list.forEach(function (provider) {
      var tr = document.createElement("tr");
      tr.appendChild(textCell(provider.business_name));
      tr.appendChild(textCell([provider.city, provider.governorate].filter(Boolean).join(", ")));
      tr.appendChild(textCell(String(provider.services_count || 0)));
      var status = document.createElement("td");
      status.appendChild(statusBadge(Boolean(provider.published)));
      tr.appendChild(status);
      var actions = document.createElement("td");
      actions.appendChild(
        actionButton(provider.published ? "Dépublier" : "Publier", {
          "data-admin-provider": provider.id,
          "data-next-published": String(!provider.published)
        })
      );
      tr.appendChild(actions);
      body.appendChild(tr);
    });
  }

  function renderServices(rows) {
    var body = els.services;
    clearChildren(body);
    var list = Array.isArray(rows) ? rows : [];
    setVisible(els.servicesEmpty, !list.length);
    list.forEach(function (service) {
      var tr = document.createElement("tr");
      tr.appendChild(textCell(service.title));
      tr.appendChild(textCell(service.provider_name));
      tr.appendChild(textCell(service.city));
      var status = document.createElement("td");
      status.appendChild(
        statusBadge(service.deleted_at ? "deleted" : service.status)
      );
      tr.appendChild(status);
      var actions = document.createElement("td");
      if (!service.deleted_at) {
        actions.appendChild(
          actionButton(service.status === "published" ? "Dépublier" : "Publier", {
            "data-admin-service": service.id,
            "data-next-status": service.status === "published" ? "draft" : "published"
          })
        );
      } else {
        var kept = document.createElement("span");
        kept.className = "small-note";
        kept.textContent = "Historique conservé";
        actions.appendChild(kept);
      }
      tr.appendChild(actions);
      body.appendChild(tr);
    });
  }

  function render(dashboard) {
    var data = dashboard || {};
    renderCounts(data.counts || {});
    renderBookings(data.latest_bookings);
    renderProviders(data.latest_providers);
    renderServices(data.latest_services);
    if (els.sessionNote) {
      els.sessionNote.textContent =
        "Dernière actualisation : " + formatDateTime(data.generated_at || new Date().toISOString());
    }
  }

  function loadDashboard(announce) {
    if (!ready()) {
      return Promise.resolve();
    }
    return Data.adminDashboard().then(function (dashboard) {
      render(dashboard);
      if (announce) {
        setFeedback(els.appFeedback, "Les données ont été actualisées.", "success");
      }
      return dashboard;
    });
  }

  function enter() {
    return loadDashboard(false)
      .then(function () {
        showApp();
      })
      .catch(function (error) {
        if (error && (error.status === 401 || error.status === 403)) {
          return SB.signOut().then(function () {
            showLogin(describeError(error), "error");
          });
        }
        showLogin(describeError(error), "error");
      });
  }

  function setBusy(value) {
    busy = value;
    if (loginButton) {
      loginButton.disabled = value;
      loginButton.textContent = value ? "Connexion…" : "Se connecter";
    }
  }

  function handleLogin(event) {
    event.preventDefault();
    if (busy || !authForm) {
      return;
    }
    setFeedback(els.feedback, "", "");
    if (!authForm.checkValidity()) {
      authForm.reportValidity();
      return;
    }
    setBusy(true);
    SB.signIn(authForm.elements.email.value, authForm.elements.password.value)
      .then(function () {
        return Data.adminDashboard();
      })
      .then(function (dashboard) {
        render(dashboard);
        showApp();
        authForm.reset();
      })
      .catch(function (error) {
        return SB.signOut()
          .catch(function () {
            return null;
          })
          .then(function () {
            showLogin(
              "Connexion refusée ou droits administrateur absents. " +
                describeError(error),
              "error"
            );
          });
      })
      .then(function () {
        setBusy(false);
      });
  }

  function handleLogout() {
    if (!ready()) {
      return;
    }
    SB.signOut()
      .catch(function () {
        return null;
      })
      .then(function () {
        showLogin("Vous êtes déconnecté de l’administration.", "success");
      });
  }

  function guardAction(button) {
    if (busy) {
      return false;
    }
    busy = true;
    button.disabled = true;
    return true;
  }

  function finishAction(button) {
    busy = false;
    if (button) {
      button.disabled = false;
    }
  }

  function handleProviderAction(button) {
    var providerId = button.getAttribute("data-admin-provider");
    var nextPublished = button.getAttribute("data-next-published") === "true";
    var message = nextPublished
      ? "Publier ce profil prestataire ? Il deviendra visible publiquement si ses services sont publiés."
      : "Dépublier ce profil prestataire ? Son profil et ses services ne seront plus visibles publiquement.";
    if (!window.confirm(message) || !guardAction(button)) {
      return;
    }
    Data.adminSetProviderPublished(providerId, nextPublished)
      .then(function () {
        setFeedback(
          els.appFeedback,
          nextPublished ? "Le profil est publié." : "Le profil est dépublié.",
          "success"
        );
        return loadDashboard(false);
      })
      .catch(function (error) {
        setFeedback(els.appFeedback, describeError(error), "error");
      })
      .then(function () {
        finishAction(button);
      });
  }

  function handleServiceAction(button) {
    var serviceId = button.getAttribute("data-admin-service");
    var nextStatus = button.getAttribute("data-next-status");
    var publish = nextStatus === "published";
    var message = publish
      ? "Publier ce service ? Il deviendra visible si le prestataire est publié."
      : "Dépublier ce service ? Il ne sera plus visible dans le catalogue public.";
    if (!window.confirm(message) || !guardAction(button)) {
      return;
    }
    Data.adminSetServiceStatus(serviceId, nextStatus)
      .then(function () {
        setFeedback(
          els.appFeedback,
          publish ? "Le service est publié." : "Le service est dépublié.",
          "success"
        );
        return loadDashboard(false);
      })
      .catch(function (error) {
        setFeedback(els.appFeedback, describeError(error), "error");
      })
      .then(function () {
        finishAction(button);
      });
  }

  /* ------------------------------------------------------------------------
     Contenu du site — aperçu local et export de site-content.js
     ------------------------------------------------------------------------ */

  var CONTENT_STORAGE_KEY = "3aresli.siteContent";
  var CONTENT_FIELDS = [
    "footerIntro",
    "footerTagline",
    "contactEmail",
    "contactCity",
    "footerBottom"
  ];

  function readContentOverrides() {
    try {
      var raw = window.localStorage.getItem(CONTENT_STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function currentContent() {
    return Object.assign({}, window.THREE_ARESLI_CONTENT || {}, readContentOverrides());
  }

  function buildContentFile(settings) {
    var lines = [
      "/* ==========================================================================",
      "   3aresli — contenu éditorial du site",
      "   Fichier généré depuis l’espace d’administration. Remplacez site-content.js",
      "   dans le projet, puis poussez sur GitHub pour publier les modifications.",
      "   ========================================================================== */",
      "",
      "window.THREE_ARESLI_CONTENT = {"
    ];
    CONTENT_FIELDS.forEach(function (key, index) {
      var value = settings[key] || "";
      lines.push(
        "  " +
          key +
          ": " +
          JSON.stringify(value) +
          (index < CONTENT_FIELDS.length - 1 ? "," : "")
      );
    });
    lines.push("};", "");
    return lines.join("\n");
  }

  function downloadTextFile(filename, text) {
    var blob = new Blob([text], { type: "text/javascript;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function setupSiteContent() {
    var form = $("[data-site-content-form]");
    if (!form) {
      return;
    }
    var feedback = $("[data-content-feedback]", form);
    var downloadButton = $("[data-content-download]", form);
    var resetButton = $("[data-content-reset]", form);
    var defaults = window.THREE_ARESLI_CONTENT || {};

    function collect() {
      var values = {};
      CONTENT_FIELDS.forEach(function (key) {
        var field = form.elements.namedItem(key);
        values[key] = field ? field.value.trim() : "";
      });
      return values;
    }

    function fill(settings) {
      CONTENT_FIELDS.forEach(function (key) {
        var field = form.elements.namedItem(key);
        if (field) {
          field.value = settings[key] || "";
        }
      });
    }

    fill(currentContent());

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var values = collect();
      if (values.contactEmail && values.contactEmail.indexOf("@") === -1) {
        setFeedback(feedback, "L’adresse e-mail publique semble invalide.", "error");
        return;
      }
      try {
        window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(values));
      } catch (error) {
        setFeedback(feedback, "Le stockage du navigateur est indisponible.", "error");
        return;
      }
      setFeedback(
        feedback,
        "Aperçu enregistré dans ce navigateur. Téléchargez site-content.js pour publier ces textes.",
        "success"
      );
    });

    if (downloadButton) {
      downloadButton.addEventListener("click", function () {
        downloadTextFile("site-content.js", buildContentFile(collect()));
        setFeedback(
          feedback,
          "Fichier téléchargé. Remplacez site-content.js dans le projet, puis poussez sur GitHub : Vercel redéploie automatiquement.",
          "success"
        );
      });
    }

    if (resetButton) {
      resetButton.addEventListener("click", function () {
        try {
          window.localStorage.removeItem(CONTENT_STORAGE_KEY);
        } catch (error) {
          /* Le stockage est déjà vide ou indisponible. */
        }
        fill(defaults);
        setFeedback(
          feedback,
          "Aperçu réinitialisé : les valeurs publiées de site-content.js sont de nouveau utilisées.",
          "success"
        );
      });
    }
  }

  function bindEvents() {
    if (authForm) {
      authForm.addEventListener("submit", handleLogin);
    }
    if (els.logout) {
      els.logout.addEventListener("click", handleLogout);
    }
    if (els.refresh) {
      els.refresh.addEventListener("click", function () {
        if (busy) {
          return;
        }
        busy = true;
        els.refresh.disabled = true;
        loadDashboard(true).catch(function (error) {
          setFeedback(els.appFeedback, describeError(error), "error");
        }).then(function () {
          busy = false;
          els.refresh.disabled = false;
        });
      });
    }
    if (els.app) {
      els.app.addEventListener("click", function (event) {
        var providerButton = event.target.closest("[data-admin-provider]");
        if (providerButton) {
          handleProviderAction(providerButton);
          return;
        }
        var serviceButton = event.target.closest("[data-admin-service]");
        if (serviceButton) {
          handleServiceAction(serviceButton);
        }
      });
    }
  }

  function init() {
    els.config = $("[data-admin-config]");
    els.login = $("[data-admin-login]");
    els.app = $("[data-admin-app]");
    els.logout = $("[data-admin-logout]");
    els.feedback = $("[data-admin-feedback]");
    els.appFeedback = $("[data-admin-app-feedback]");
    els.bookings = $("[data-admin-bookings]");
    els.bookingsEmpty = $("[data-admin-bookings-empty]");
    els.providers = $("[data-admin-providers]");
    els.providersEmpty = $("[data-admin-providers-empty]");
    els.services = $("[data-admin-services]");
    els.servicesEmpty = $("[data-admin-services-empty]");
    els.sessionNote = $("[data-admin-session]");
    els.refresh = $("[data-admin-refresh]");
    authForm = $("[data-admin-auth-form]");
    loginButton = authForm ? authForm.querySelector('button[type="submit"]') : null;

    bindEvents();
    setupSiteContent();

    if (!ready()) {
      showConfig();
      return;
    }
    if (!SB.isConfigured()) {
      showConfig();
      return;
    }
    if (SB.session()) {
      enter();
    } else {
      showLogin("", "");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
