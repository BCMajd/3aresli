/* ==========================================================================
   3aresli — logique applicative de la démonstration locale
   Comptes, catalogue dynamique, profils, favoris, gestion des services et
   demandes de réservation. Les données sont simulées dans localStorage.
   ========================================================================== */

(function () {
  "use strict";

  var D = window.ThreeAresliData;
  var S = window.ThreeAresliStore;

  if (!D || !S) {
    return;
  }

  var currentUser = null;
  var params = new URLSearchParams(window.location.search);

  /* ------------------------------------------------------------------------
     Petites fabriques DOM — tout texte saisi est inséré avec textContent.
     ------------------------------------------------------------------------ */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = text;
    }
    return node;
  }

  function link(className, href, text) {
    var node = el("a", className, text);
    node.href = href;
    return node;
  }

  function iconSpan(kind) {
    var span = el("span", "inline-icon");
    span.setAttribute("aria-hidden", "true");
    var paths = {
      pin:
        '<svg viewBox="0 0 24 24" focusable="false"><path d="M12 21s6-5.4 6-10a6 6 0 1 0-12 0c0 4.6 6 10 6 10Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
      calendar:
        '<svg viewBox="0 0 24 24" focusable="false"><rect x="3.5" y="5" width="17" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7.5 3v4M16.5 3v4M3.5 10h17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
      check:
        '<svg viewBox="0 0 24 24" focusable="false"><path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    };
    span.innerHTML = paths[kind] || paths.check;
    return span;
  }

  function statusBadge(status) {
    var badge = el("span", "status " + S.statusClass(status), S.statusLabel(status));
    return badge;
  }

  /* ------------------------------------------------------------------------
     Notes et avis — données de démonstration explicitement signalées.
     ------------------------------------------------------------------------ */

  function formatRating(value) {
    return Number(value).toFixed(1).replace(".", ",");
  }

  function serviceRating(service) {
    if (!service) {
      return null;
    }
    if (typeof service.rating === "number" && service.rating > 0) {
      return service.rating;
    }
    var reviews = Array.isArray(service.reviews) ? service.reviews : [];
    if (!reviews.length) {
      return null;
    }
    var total = reviews.reduce(function (sum, review) {
      return sum + (Number(review.rating) || 0);
    }, 0);
    return total / reviews.length;
  }

  function serviceReviewCount(service) {
    if (!service) {
      return 0;
    }
    if (typeof service.reviewCount === "number") {
      return service.reviewCount;
    }
    return Array.isArray(service.reviews) ? service.reviews.length : 0;
  }

  function starIcon(filled) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "rating__star" + (filled ? " rating__star--on" : ""));
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"
    );
    path.setAttribute("fill", filled ? "currentColor" : "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.3");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function ratingStars(rating) {
    var wrapper = el("span", "rating__stars");
    var rounded = Math.round(Number(rating) || 0);
    for (var index = 1; index <= 5; index += 1) {
      wrapper.appendChild(starIcon(index <= rounded));
    }
    return wrapper;
  }

  function ratingLine(service, options) {
    var rating = serviceRating(service);
    if (!rating) {
      return null;
    }
    var settings = options || {};
    var line = el("p", "rating");
    line.appendChild(ratingStars(rating));
    line.appendChild(el("span", "rating__value", formatRating(rating)));
    line.appendChild(
      el(
        "span",
        "rating__count",
        settings.hideCount ? "sur 5" : "· " + serviceReviewCount(service) + " avis"
      )
    );
    line.setAttribute(
      "aria-label",
      "Note de " +
        formatRating(rating) +
        " sur 5, " +
        serviceReviewCount(service) +
        " avis de démonstration"
    );
    return line;
  }

  function formatReviewDate(value) {
    var date = new Date(value);
    if (isNaN(date.getTime())) {
      return "";
    }
    return date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  }


  function serviceStatusBadge(status) {
    var modifier =
      status === "published"
        ? "status--accepted"
        : status === "draft"
          ? "status--waiting"
          : "status--cancelled";
    return el("span", "status " + modifier, S.serviceStatusLabel(status));
  }

  function showAlert(container, message, type) {
    if (!container) {
      return null;
    }
    container.textContent = "";
    container.hidden = false;
    container.classList.add("form-feedback");
    var alert = el(
      "div",
      "alert alert--" + (type === "success" ? "success" : type === "info" ? "info" : "error")
    );
    alert.setAttribute("role", type === "error" ? "alert" : "status");
    alert.setAttribute("tabindex", "-1");
    alert.textContent = message;
    container.appendChild(alert);
    alert.focus();
    return alert;
  }

  function clearAlert(container) {
    if (!container) {
      return;
    }
    container.textContent = "";
    container.hidden = true;
  }

  function emptyPanel(title, text, href, label) {
    var panel = el("div", "empty-state");
    panel.appendChild(el("h3", null, title));
    panel.appendChild(el("p", null, text));
    if (href) {
      panel.appendChild(link("btn btn--outline", href, label));
    }
    return panel;
  }

  function pageName() {
    var seg = window.location.pathname.split("/").pop() || "index";
    return seg.replace(/\.html$/i, "") || "index";
  }

  function safeNext() {
    var next = params.get("next");
    if (!next) {
      return "";
    }
    if (/^[a-z0-9][a-z0-9-]*(\.html)?(\?[^#]*)?$/i.test(next)) {
      return next.replace(/\.html(?=\?|$)/i, "");
    }
    return "";
  }

  function redirectToLogin() {
    var target = pageName() + window.location.search;
    window.location.replace("connexion?next=" + encodeURIComponent(target));
    return null;
  }

  function requireRole(role) {
    var user = S.getSessionUser();
    if (!user) {
      return redirectToLogin();
    }
    if (user.role !== role) {
      S.flash(
        role === "client"
          ? "Cette page est réservée aux comptes client. Vous avez été redirigé vers votre espace."
          : "Cette page est réservée aux comptes prestataire. Vous avez été redirigé vers votre espace.",
        "info"
      );
      window.location.replace(
        user.role === "prestataire" ? "espace-prestataire" : "compte"
      );
      return null;
    }
    return user;
  }

  function setFormBusy(form, busy, label) {
    var submit = form.querySelector('button[type="submit"]');
    form.setAttribute("aria-busy", busy ? "true" : "false");
    if (submit) {
      submit.disabled = busy;
      if (busy) {
        submit.dataset.originalLabel = submit.textContent;
        submit.textContent = label || "Traitement…";
      } else if (submit.dataset.originalLabel) {
        submit.textContent = submit.dataset.originalLabel;
        delete submit.dataset.originalLabel;
      }
    }
  }

  function formValue(form, name) {
    var field = form.elements.namedItem(name);
    return field ? field.value : "";
  }

  function fillSelect(select, items, valueKey, labelKey, selectedValue) {
    if (!select) {
      return;
    }
    select.textContent = "";
    items.forEach(function (item) {
      var option = document.createElement("option");
      option.value = typeof item === "string" ? item : item[valueKey];
      option.textContent = typeof item === "string" ? item : item[labelKey];
      if (selectedValue && option.value === selectedValue) {
        option.selected = true;
      }
      select.appendChild(option);
    });
  }

  function categoryOptions(select, selected) {
    if (!select) {
      return;
    }
    select.textContent = "";
    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Choisir une catégorie";
    select.appendChild(placeholder);
    D.CATEGORIES.forEach(function (category) {
      var option = document.createElement("option");
      option.value = category.slug;
      option.textContent = category.name;
      if (selected === category.slug) {
        option.selected = true;
      }
      select.appendChild(option);
    });
  }

  function governorateOptions(select, selected) {
    if (!select) {
      return;
    }
    select.textContent = "";
    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Choisir un gouvernorat";
    select.appendChild(placeholder);
    D.GOVERNORATES.forEach(function (governorate) {
      var option = document.createElement("option");
      option.value = governorate;
      option.textContent = governorate;
      if (selected === governorate) {
        option.selected = true;
      }
      select.appendChild(option);
    });
  }

  /* ------------------------------------------------------------------------
     En-tête de compte, messages et déconnexion
     ------------------------------------------------------------------------ */

  function dashboardHref(user) {
    return user.role === "prestataire" ? "espace-prestataire" : "compte";
  }

  function setupAccountNav() {
    var nav = document.querySelector(".nav-actions");
    if (nav) {
      nav.textContent = "";
      if (currentUser) {
        var account = link(
          "btn btn--ghost btn--sm",
          dashboardHref(currentUser),
          currentUser.role === "prestataire" ? "Espace prestataire" : "Mon compte"
        );
        if (
          (currentUser.role === "client" && pageName() === "compte") ||
          (currentUser.role === "prestataire" && pageName() === "espace-prestataire")
        ) {
          account.setAttribute("aria-current", "page");
        }
        var logout = el("button", "btn btn--primary btn--sm", "Déconnexion");
        logout.type = "button";
        logout.setAttribute("data-logout", "");
        nav.appendChild(account);
        nav.appendChild(logout);
      } else {
        nav.appendChild(link("btn btn--ghost btn--sm", "connexion", "Connexion"));
        nav.appendChild(link("btn btn--primary btn--sm", "inscription", "Inscription"));
      }
    }

    var footerList = document.querySelector("[data-account-footer]");
    if (footerList) {
      footerList.textContent = "";
      if (currentUser) {
        var items = [
          [dashboardHref(currentUser), currentUser.role === "prestataire" ? "Espace prestataire" : "Mon compte"],
          [
            currentUser.role === "prestataire" ? "mes-services" : "mes-reservations",
            currentUser.role === "prestataire" ? "Mes services" : "Mes demandes"
          ]
        ];
        items.forEach(function (item) {
          var li = document.createElement("li");
          li.appendChild(link(null, item[0], item[1]));
          footerList.appendChild(li);
        });
        var logoutItem = document.createElement("li");
        var logoutLink = el("a", null, "Déconnexion");
        logoutLink.href = "#";
        logoutLink.setAttribute("data-logout", "");
        logoutItem.appendChild(logoutLink);
        footerList.appendChild(logoutItem);
      } else {
        [
          ["inscription", "Créer un compte"],
          ["connexion", "Se connecter"],
          ["inscription?type=prestataire", "Devenir prestataire"]
        ].forEach(function (item) {
          var li = document.createElement("li");
          li.appendChild(link(null, item[0], item[1]));
          footerList.appendChild(li);
        });
      }
    }
  }

  function setupFlash() {
    var main = document.querySelector("main");
    var flash = S.consumeFlash();
    if (!main) {
      return;
    }
    if (flash && flash.message) {
      var wrap = el("div", "container flash-region");
      var alert = el(
        "div",
        "alert alert--" + (flash.type === "success" ? "success" : flash.type === "error" ? "error" : "info"),
        flash.message
      );
      alert.setAttribute("role", flash.type === "error" ? "alert" : "status");
      wrap.appendChild(alert);
      main.insertBefore(wrap, main.firstChild);
    }
  }

  document.addEventListener("click", function (event) {
    var logout = event.target.closest("[data-logout]");
    if (logout) {
      event.preventDefault();
      S.logout();
      S.flash("Vous êtes déconnecté de la démonstration. Les données restent dans ce navigateur.", "info");
      window.location.href = "./";
      return;
    }

    var reset = event.target.closest("[data-reset-demo]");
    if (reset) {
      event.preventDefault();
      var confirmed = window.confirm(
        "Réinitialiser la démonstration 3aresli ?\n\nTous les comptes, services, favoris et demandes enregistrés dans ce navigateur seront supprimés, puis les données d’exemple seront recréées. Cette action est irréversible."
      );
      if (!confirmed) {
        return;
      }
      S.resetDemo().then(function () {
        S.flash("La démonstration a été réinitialisée. Les données d’exemple ont été recréées.", "success");
        window.location.href = "./";
      });
    }
  });

  /* ------------------------------------------------------------------------
     Catalogue public : cartes, filtres, états vides
     ------------------------------------------------------------------------ */

  function serviceMatchesQuery(entry, query) {
    if (!query) {
      return true;
    }
    var haystack = [
      entry.service.title,
      entry.service.description,
      entry.service.city,
      entry.service.governorate,
      entry.provider.businessName,
      S.categoryName(entry.service.category)
    ]
      .join(" ")
      .toLowerCase();
    return haystack.indexOf(query) !== -1;
  }

  function priceMatches(price, filter) {
    if (!filter) {
      return true;
    }
    if (filter === "non-communique") {
      return price === null || price === undefined || price === "";
    }
    if (filter === "moins-1000") {
      return typeof price === "number" && price > 0 && price < 1000;
    }
    if (filter === "1000-1500") {
      return typeof price === "number" && price >= 1000 && price <= 1500;
    }
    if (filter === "plus-1500") {
      return typeof price === "number" && price > 1500;
    }
    return true;
  }

  function createServiceCard(entry) {
    var service = entry.service;
    var provider = entry.provider;
    var card = el("article", "provider-card");

    var media = el("div", "provider-card__media");
    var image = document.createElement("img");
    image.src =
      provider.coverImage ||
      service.image ||
      D.CATEGORY_BY_SLUG[service.category].image;
    image.alt = service.title + " — " + S.categoryName(service.category) + " à " + service.city;
    image.title = service.title + " — " + provider.businessName;
    image.width = 800;
    image.height = 600;
    image.loading = "lazy";
    image.decoding = "async";
    media.appendChild(image);
    var tag = el(
      "span",
      "media-tag",
      S.categoryName(service.category)
    );
    media.appendChild(tag);
    media.appendChild(el("span", "demo-tag", "Exemple de démonstration"));
    card.appendChild(media);

    var body = el("div", "provider-card__body");
    var meta = el("p", "provider-card__meta");
    meta.appendChild(el("span", null, S.categoryName(service.category)));
    meta.appendChild(el("span", "meta-sep", "·"));
    var location = el("span", null);
    location.appendChild(iconSpan("pin"));
    location.appendChild(document.createTextNode(service.city + ", " + service.governorate));
    meta.appendChild(location);
    body.appendChild(meta);

    var title = el("h3");
    var titleLink = link(null, "prestataire?id=" + encodeURIComponent(provider.id), service.title);
    title.appendChild(titleLink);
    body.appendChild(title);

    var providerLine = el("p", "provider-card__provider");
    providerLine.appendChild(document.createTextNode("Proposé par "));
    providerLine.appendChild(
      link(null, "prestataire?id=" + encodeURIComponent(provider.id), provider.businessName)
    );
    body.appendChild(providerLine);

    var rating = ratingLine(service);
    if (rating) {
      body.appendChild(rating);
    }

    var description = service.description;
    if (description.length > 180) {
      description = description.slice(0, 177).replace(/\s+\S*$/, "") + "…";
    }
    body.appendChild(el("p", "provider-card__desc", description));

    if (service.availabilityNote) {
      body.appendChild(el("p", "availability", service.availabilityNote));
    }

    var footer = el("div", "provider-card__footer");
    var price = el("p", "provider-price");
    price.appendChild(
      el("span", null, service.price === null || service.price === undefined ? "Tarif" : "Tarif indicatif")
    );
    price.appendChild(el("strong", null, S.formatPrice(service)));
    footer.appendChild(price);
    footer.appendChild(
      link(
        "btn btn--outline btn--sm",
        "prestataire?id=" + encodeURIComponent(provider.id),
        "Voir le profil"
      )
    );
    body.appendChild(footer);

    card.appendChild(body);
    return card;
  }

  function initCatalog() {
    var grid = document.querySelector("[data-catalog-grid]");
    if (!grid) {
      return;
    }
    var form = document.querySelector("[data-catalog-filters]");
    var countElement = document.querySelector("[data-catalog-count]");
    var emptyElement = document.querySelector("[data-catalog-empty]");
    var fixedCategory = grid.getAttribute("data-category-fixed") || "";

    var entries = S.publicServices()
      .map(function (service) {
        return { service: service, provider: S.getProviderById(service.providerId) };
      })
      .filter(function (entry) {
        return Boolean(entry.provider) && (!fixedCategory || entry.service.category === fixedCategory);
      })
      .sort(function (a, b) {
        return (
          a.provider.businessName.localeCompare(b.provider.businessName, "fr") ||
          a.service.title.localeCompare(b.service.title, "fr")
        );
      });

    var categorySelect = form ? form.elements.namedItem("categorie") : null;
    var citySelect = form ? form.elements.namedItem("ville") : null;
    var budgetSelect = form ? form.elements.namedItem("budget") : null;
    var availabilitySelect = form ? form.elements.namedItem("disponibilite") : null;
    var searchInput = form ? form.elements.namedItem("q") : null;

    function selectHasValue(select, value) {
      if (!select || !value) {
        return false;
      }
      return Array.prototype.some.call(select.options, function (option) {
        return option.value === value;
      });
    }

    function governorateName(value) {
      return D.GOVERNORATE_BY_SLUG[value] || value;
    }

    if (form) {
      if (selectHasValue(categorySelect, params.get("categorie"))) {
        categorySelect.value = params.get("categorie");
      }
      if (selectHasValue(citySelect, params.get("ville"))) {
        citySelect.value = params.get("ville");
      }
      if (selectHasValue(budgetSelect, params.get("budget"))) {
        budgetSelect.value = params.get("budget");
      }
      if (selectHasValue(availabilitySelect, params.get("disponibilite"))) {
        availabilitySelect.value = params.get("disponibilite");
      }
      if (searchInput && params.get("q")) {
        searchInput.value = params.get("q");
      }
    }

    function apply(updateUrl) {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var category = categorySelect ? categorySelect.value : "";
      var cityValue = citySelect ? citySelect.value : "";
      var city = governorateName(cityValue);
      var budget = budgetSelect ? budgetSelect.value : "";
      var availability = availabilitySelect ? availabilitySelect.value : "";
      var visible = 0;

      grid.textContent = "";
      entries.forEach(function (entry) {
        var service = entry.service;
        var matches =
          (!category || service.category === category) &&
          (!city || service.city === city || service.governorate === city) &&
          priceMatches(service.price, budget) &&
          (!availability ||
            (availability === "indiquee" && Boolean(service.availabilityNote)) ||
            (availability === "non" && !service.availabilityNote)) &&
          serviceMatchesQuery(entry, query);

        if (matches) {
          visible += 1;
          grid.appendChild(createServiceCard(entry));
        }
      });

      if (countElement) {
        countElement.textContent =
          visible +
          " service" +
          (visible > 1 ? "s" : "") +
          " affiché" +
          (visible > 1 ? "s" : "") +
          " sur " +
          entries.length;
      }
      if (emptyElement) {
        emptyElement.hidden = visible !== 0;
      }
      grid.hidden = visible === 0;

      if (updateUrl) {
        var next = new URLSearchParams();
        if (query) {
          next.set("q", query);
        }
        if (category) {
          next.set("categorie", category);
        }
        if (cityValue) {
          next.set("ville", cityValue);
        }
        if (budget) {
          next.set("budget", budget);
        }
        if (availability) {
          next.set("disponibilite", availability);
        }
        try {
          var search = next.toString();
          window.history.replaceState(null, "", window.location.pathname + (search ? "?" + search : ""));
        } catch (error) {
          /* Le site peut être ouvert directement en local. */
        }
      }
    }

    function reset() {
      if (form) {
        form.reset();
      }
      apply(true);
    }

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        apply(true);
      });
      form.addEventListener("change", function (event) {
        if (event.target.matches("select, input")) {
          apply(true);
        }
      });
      var resetButton = form.querySelector("[data-reset-filters]");
      if (resetButton) {
        resetButton.addEventListener("click", reset);
      }
    }
    if (emptyElement) {
      var emptyReset = emptyElement.querySelector("[data-catalog-empty-reset]");
      if (emptyReset) {
        emptyReset.addEventListener("click", reset);
      }
    }

    apply(false);
  }

  /* ------------------------------------------------------------------------
     Profil public d’un prestataire
     ------------------------------------------------------------------------ */

  function initProfile() {
    var root = document.querySelector("[data-profile-root]");
    if (!root) {
      return;
    }
    var titleElement = document.querySelector("[data-profile-title]");
    var leadElement = document.querySelector("[data-profile-lead]");
    var metaElement = document.querySelector("[data-profile-meta]");
    var providerId = params.get("id");
    var provider = providerId ? S.getProviderById(providerId) : null;
    var services = provider
      ? S.providerServices(provider.id).filter(function (service) {
          return service.status === "published";
        })
      : [];

    root.textContent = "";

    if (!provider || !provider.published) {
      if (titleElement) {
        titleElement.textContent = "Fiche prestataire";
      }
      if (leadElement) {
        leadElement.textContent =
          "Cette fiche n’existe pas, n’est pas publiée ou a été retirée de la démonstration.";
      }
      if (metaElement) {
        metaElement.textContent = "";
      }
      root.appendChild(
        emptyPanel(
          "Fiche introuvable",
          "Choisissez un profil dans la liste des prestataires de démonstration ou explorez une catégorie.",
          "prestataires",
          "Voir les profils disponibles"
        )
      );
      return;
    }

    document.title = provider.businessName + " — 3aresli";
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        "href",
        "https://3aresli.vercel.app/prestataire?id=" + encodeURIComponent(provider.id)
      );
    }
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", provider.businessName + " — 3aresli");
    }
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute(
        "content",
        "https://3aresli.vercel.app/prestataire?id=" + encodeURIComponent(provider.id)
      );
    }
    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Profil de démonstration 3aresli : " +
          provider.businessName +
          ", " +
          provider.city +
          " (" +
          provider.governorate +
          "). Services, tarifs et demandes de réservation fictifs."
      );
    }
    if (titleElement) {
      titleElement.textContent = provider.businessName;
    }
    if (leadElement) {
      leadElement.textContent =
        "Profil de démonstration basé à " +
        provider.city +
        " (" +
        provider.governorate +
        "). Les services, tarifs et disponibilités sont fictifs.";
    }
    if (metaElement) {
      metaElement.textContent = "";
      metaElement.appendChild(el("span", "badge badge--gold", "Profil de démonstration"));
      var location = el("span");
      location.appendChild(iconSpan("pin"));
      location.appendChild(document.createTextNode(provider.city + ", " + provider.governorate));
      metaElement.appendChild(location);
      var count = el("span");
      count.appendChild(document.createTextNode(services.length + " service" + (services.length > 1 ? "s" : "") + " publié" + (services.length > 1 ? "s" : "")));
      metaElement.appendChild(count);

      var weightedSum = 0;
      var weightedCount = 0;
      services.forEach(function (service) {
        var value = serviceRating(service);
        if (value) {
          weightedSum += value * serviceReviewCount(service);
          weightedCount += serviceReviewCount(service);
        }
      });
      if (weightedCount > 0) {
        var providerRating = el("span", "rating rating--inline");
        providerRating.appendChild(ratingStars(weightedSum / weightedCount));
        providerRating.appendChild(el("span", "rating__value", formatRating(weightedSum / weightedCount)));
        providerRating.appendChild(el("span", "rating__count", "· " + weightedCount + " avis"));
        providerRating.setAttribute(
          "aria-label",
          "Note moyenne de " +
            formatRating(weightedSum / weightedCount) +
            " sur 5, " +
            weightedCount +
            " avis de démonstration"
        );
        metaElement.appendChild(providerRating);
      }
    }

    var notice = el("div", "notice detail-notice");
    notice.appendChild(el("span", "notice__icon", "i"));
    var noticeText = el("p");
    var strong = el("strong", null, "Profil de démonstration.");
    noticeText.appendChild(strong);
    noticeText.appendChild(
      document.createTextNode(
        " Ce prestataire est fictif. Les services, les tarifs et les avis présentés sont des exemples clairement identifiés. Les demandes restent dans ce navigateur et ne sont jamais transmises."
      )
    );
    notice.appendChild(noticeText);
    root.appendChild(notice);

    var layout = el("div", "detail-layout");
    var main = el("div", "detail-main");
    var aside = el("aside", "detail-aside");
    aside.setAttribute("aria-label", "Demande de réservation");

    /* Galerie construite à partir des visuels du profil et des services publiés. */
    var galleryImages = [];
    if (Array.isArray(provider.gallery)) {
      provider.gallery.forEach(function (image) {
        if (image && galleryImages.indexOf(image) === -1) {
          galleryImages.push(image);
        }
      });
    }
    if (provider.coverImage && galleryImages.indexOf(provider.coverImage) === -1) {
      galleryImages.unshift(provider.coverImage);
    }
    services.forEach(function (service) {
      var image = service.image || D.CATEGORY_BY_SLUG[service.category].image;
      if (galleryImages.indexOf(image) === -1) {
        galleryImages.push(image);
      }
    });
    if (!galleryImages.length) {
      galleryImages.push(
        (D.CATEGORY_BY_SLUG["salles-de-mariage"] || D.CATEGORY_BY_SLUG["autres-services"]).image
      );
    }

    var gallery = el("div", "detail-gallery");
    var galleryMain = el("div", "gallery-main");
    var mainImage = document.createElement("img");
    mainImage.src = provider.coverImage || galleryImages[0];
    mainImage.alt = provider.businessName + " — " + provider.city;
    mainImage.title = provider.businessName + " — " + S.categoryName(services[0] ? services[0].category : "autres-services");
    mainImage.width = 800;
    mainImage.height = 600;
    mainImage.decoding = "async";
    mainImage.setAttribute("data-profile-gallery-main", "");
    galleryMain.appendChild(mainImage);
    gallery.appendChild(galleryMain);

    var thumbs = null;
    var currentIndex = 0;

    function showImage(index) {
      currentIndex = (index + galleryImages.length) % galleryImages.length;
      mainImage.src = galleryImages[currentIndex];
      mainImage.alt = provider.businessName + " — photo " + (currentIndex + 1);
      if (thumbs) {
        Array.prototype.forEach.call(thumbs.children, function (button, position) {
          button.setAttribute("aria-pressed", String(position + 1 === currentIndex));
        });
      }
    }

    if (galleryImages.length > 1) {
      var previousButton = el("button", "gallery-nav gallery-nav--prev");
      previousButton.type = "button";
      previousButton.setAttribute("aria-label", "Photo précédente");
      previousButton.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      previousButton.addEventListener("click", function () {
        showImage(currentIndex - 1);
      });
      galleryMain.appendChild(previousButton);

      var nextButton = el("button", "gallery-nav gallery-nav--next");
      nextButton.type = "button";
      nextButton.setAttribute("aria-label", "Photo suivante");
      nextButton.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      nextButton.addEventListener("click", function () {
        showImage(currentIndex + 1);
      });
      galleryMain.appendChild(nextButton);

      galleryMain.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          showImage(currentIndex - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          showImage(currentIndex + 1);
        }
      });
    }

    if (galleryImages.length > 1) {
      thumbs = el("div", "gallery-thumbs");
      galleryImages.slice(1).forEach(function (source, index) {
        var button = el("button", "gallery-thumb");
        button.type = "button";
        button.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-label", "Afficher la photo " + (index + 2));
        var image = document.createElement("img");
        image.src = source;
        image.alt = "";
        image.title = provider.businessName + " — photo " + (index + 2);
        image.width = 800;
        image.height = 600;
        image.loading = "lazy";
        image.decoding = "async";
        button.appendChild(image);
        button.addEventListener("click", function () {
          showImage(index + 1);
        });
        thumbs.appendChild(button);
      });
      gallery.appendChild(thumbs);
    }
    main.appendChild(gallery);

    var mobileCta;
    if (currentUser && currentUser.id === provider.userId) {
      mobileCta = link(
        "btn btn--primary btn--block detail-mobile-cta",
        "espace-prestataire",
        "Gérer mon espace prestataire"
      );
    } else if (currentUser && currentUser.role === "client" && services.length) {
      mobileCta = link(
        "btn btn--primary btn--block detail-mobile-cta",
        "demande-reservation?service=" + encodeURIComponent(services[0].id),
        "Demander une réservation"
      );
    } else if (!currentUser && services.length) {
      mobileCta = link(
        "btn btn--primary btn--block detail-mobile-cta",
        "connexion?next=" + encodeURIComponent("prestataire?id=" + provider.id),
        "Se connecter pour demander une réservation"
      );
    } else {
      mobileCta = link(
        "btn btn--primary btn--block detail-mobile-cta",
        "prestataires",
        "Explorer les services"
      );
    }
    main.appendChild(mobileCta);

    var about = el("section", "detail-block");
    about.appendChild(el("h2", null, "À propos de ce profil"));
    about.appendChild(
      el(
        "p",
        null,
        provider.description ||
          "Ce prestataire de démonstration n’a pas encore renseigné de présentation."
      )
    );
    var features = el("div", "feature-grid");
    [
      ["Localisation", provider.city + ", " + provider.governorate],
      ["Zone d’intervention", provider.zone || "Non renseignée"],
      [
        "Catégories",
        services.length
          ? Array.from(
              new Set(
                services.map(function (service) {
                  return S.categoryName(service.category);
                })
              )
            ).join(", ")
          : "Aucune catégorie publiée"
      ],
      ["Statut", "Profil de démonstration — non vérifié"]
    ].forEach(function (item) {
      var feature = el("div", "feature");
      feature.appendChild(el("strong", null, item[0]));
      feature.appendChild(el("span", null, item[1]));
      features.appendChild(feature);
    });
    about.appendChild(features);
    main.appendChild(about);

    var serviceSection = el("section", "detail-block");
    serviceSection.appendChild(el("h2", null, "Services publiés"));
    serviceSection.appendChild(
      el(
        "p",
        null,
        "Ces services sont des exemples de démonstration. Une demande de réservation doit être acceptée par le prestataire ; elle n’est jamais confirmée automatiquement."
      )
    );
    var serviceList = el("div", "service-list");
    if (!services.length) {
      serviceList.appendChild(
        emptyPanel(
          "Aucun service publié",
          "Ce profil de démonstration ne propose actuellement aucune offre publique.",
          "prestataires",
          "Voir d’autres profils"
        )
      );
    } else {
      services.forEach(function (service) {
        var item = el("article", "service-item service-item--rich");
        var content = el("div", "service-item__content");
        var heading = el("h3");
        heading.appendChild(
          link(null, "prestataire?id=" + encodeURIComponent(provider.id), service.title)
        );
        content.appendChild(heading);
        content.appendChild(el("p", "service-item__category", S.categoryName(service.category)));
        var serviceRatingLine = ratingLine(service, { hideLabel: true });
        if (serviceRatingLine) {
          content.appendChild(serviceRatingLine);
        }
        content.appendChild(el("p", null, service.description));
        if (service.availabilityNote) {
          content.appendChild(el("p", "availability", service.availabilityNote));
        }
        item.appendChild(content);

        var action = el("div", "service-item__action");
        action.appendChild(el("p", "service-price", S.formatPrice(service)));
        if (currentUser && currentUser.id === provider.userId) {
          action.appendChild(
            link("btn btn--outline btn--sm", "ajouter-service?id=" + encodeURIComponent(service.id), "Modifier")
          );
        } else if (currentUser && currentUser.role === "client") {
          action.appendChild(
            link(
              "btn btn--primary btn--sm",
              "demande-reservation?service=" + encodeURIComponent(service.id),
              "Demander une réservation"
            )
          );
        } else if (!currentUser) {
          action.appendChild(
            link(
              "btn btn--outline btn--sm",
              "connexion?next=" +
                encodeURIComponent("demande-reservation?service=" + service.id),
              "Se connecter pour demander"
            )
          );
        } else {
          action.appendChild(
            el("p", "small-note", "Demande réservée aux comptes client.")
          );
        }
        item.appendChild(action);
        serviceList.appendChild(item);
      });
    }
    serviceSection.appendChild(serviceList);
    serviceSection.appendChild(
      el("p", "small-note", "Les tarifs, notes et disponibilités ci-dessus sont des exemples de démonstration, clairement identifiés comme tels.")
    );
    main.appendChild(serviceSection);

    var reviews = el("section", "detail-block reviews-block");
    reviews.appendChild(el("h2", null, "Avis"));
    reviews.appendChild(
      el(
        "p",
        "small-note",
        "Avis fictifs de démonstration : ils illustrent l’affichage des notes. Aucun client réel n’a évalué ce prestataire."
      )
    );

    var reviewList = el("ul", "review-list");
    var collected = [];
    services.forEach(function (service) {
      (Array.isArray(service.reviews) ? service.reviews : []).forEach(function (review) {
        collected.push({ review: review, service: service });
      });
    });

    if (!collected.length) {
      reviews.appendChild(
        el("p", null, "Aucun avis n’est encore affiché pour ce profil de démonstration.")
      );
    } else {
      collected.slice(0, 6).forEach(function (entry) {
        var item = el("li", "review");
        var head = el("div", "review__head");
        head.appendChild(el("strong", null, entry.review.author));
        var place = [entry.review.city, formatReviewDate(entry.review.date)]
          .filter(Boolean)
          .join(" · ");
        if (place) {
          head.appendChild(el("span", null, place));
        }
        item.appendChild(head);
        var stars = el("p", "review__rating");
        stars.appendChild(ratingStars(entry.review.rating));
        stars.appendChild(el("span", "rating__value", formatRating(entry.review.rating)));
        item.appendChild(stars);
        item.appendChild(el("p", "review__text", entry.review.text));
        item.appendChild(el("p", "review__service", "À propos de : " + entry.service.title));
        reviewList.appendChild(item);
      });
      reviews.appendChild(reviewList);
      if (collected.length > 6) {
        reviews.appendChild(
          el("p", "small-note", "Six avis sont affichés sur " + collected.length + " dans cette démonstration.")
        );
      }
    }
    main.appendChild(reviews);

    var locationSection = el("section", "detail-block");
    locationSection.appendChild(el("h2", null, "Localisation"));
    locationSection.appendChild(
      el(
        "p",
        null,
        "La zone ci-dessous est déclarée par le prestataire de démonstration. Aucune adresse exacte ni coordonnée GPS réelle n’est communiquée."
      )
    );
    var mapPanel = el("div", "map-panel");
    mapPanel.setAttribute("role", "img");
    mapPanel.setAttribute("aria-label", "Zone indicative : " + provider.city + ", " + provider.governorate);
    var mapCard = el("div", "map-card");
    mapCard.appendChild(iconSpan("pin"));
    var mapText = el("div");
    mapCard.appendChild(mapText);
    mapText.appendChild(el("strong", null, provider.city + ", " + provider.governorate));
    mapText.appendChild(el("span", null, "Zone d’intervention : " + (provider.zone || "non renseignée")));
    mapPanel.appendChild(mapCard);
    locationSection.appendChild(mapPanel);
    main.appendChild(locationSection);

    layout.appendChild(main);

    /* Encart latéral */
    var bookingCard = el("div", "booking-card");
    var priceBlock = el("div", "booking-card__price");
    priceBlock.appendChild(el("span", null, "Services publiés"));
    priceBlock.appendChild(el("strong", null, String(services.length)));
    priceBlock.appendChild(el("small", null, "Tarifs indicatifs en TND, lorsqu’ils sont renseignés."));
    bookingCard.appendChild(priceBlock);

    var bookingBody = el("div", "booking-card__body");
    [
      provider.city + ", " + provider.governorate,
      "Le prestataire accepte ou refuse la demande",
      "Aucun paiement en ligne"
    ].forEach(function (text) {
      var p = el("p");
      p.appendChild(iconSpan("check"));
      p.appendChild(document.createTextNode(text));
      bookingBody.appendChild(p);
    });
    bookingCard.appendChild(bookingBody);

    if (currentUser && currentUser.role === "client") {
      var favorite = el("button", "btn btn--outline btn--block favorite-toggle");
      favorite.type = "button";
      var active = S.isFavorite(currentUser.id, provider.id);
      favorite.setAttribute("aria-pressed", String(active));
      favorite.textContent = active ? "Retirer des favoris" : "Ajouter aux favoris";
      favorite.addEventListener("click", function () {
        var result = S.toggleFavorite(currentUser.id, provider.id);
        if (result.ok) {
          favorite.setAttribute("aria-pressed", String(result.added));
          favorite.textContent = result.added ? "Retirer des favoris" : "Ajouter aux favoris";
        }
      });
      bookingCard.appendChild(favorite);
    }

    if (services.length && currentUser && currentUser.role === "client") {
      bookingCard.appendChild(
        link(
          "btn btn--primary btn--block",
          "demande-reservation?service=" + encodeURIComponent(services[0].id),
          "Demander une réservation"
        )
      );
    } else if (!currentUser) {
      bookingCard.appendChild(
        link(
          "btn btn--primary btn--block",
          "connexion?next=" + encodeURIComponent("prestataire?id=" + provider.id),
          "Se connecter pour demander"
        )
      );
    } else if (currentUser.role === "prestataire" && currentUser.id !== provider.userId) {
      bookingCard.appendChild(
        el("p", "small-note", "Seul un compte client peut envoyer une demande de réservation.")
      );
    }

    if (currentUser && currentUser.id === provider.userId) {
      bookingCard.appendChild(
        link("btn btn--outline btn--block", "espace-prestataire", "Gérer mon espace prestataire")
      );
    }

    bookingCard.appendChild(
      el(
        "p",
        "booking-card__foot",
        "Démonstration : aucune demande réelle n’est envoyée et aucune réservation n’est confirmée avant l’acceptation du prestataire."
      )
    );
    aside.appendChild(bookingCard);
    layout.appendChild(aside);
    root.appendChild(layout);
  }

  /* ------------------------------------------------------------------------
     Inscription et connexion
     ------------------------------------------------------------------------ */

  function initSignup() {
    document.querySelectorAll("[data-signup]").forEach(function (form) {
      var feedback =
        form.querySelector("[data-form-feedback]") ||
        form.parentElement.querySelector("[data-form-feedback]");

      if (currentUser) {
        var existing = form.querySelector("[data-existing-session]");
        if (!existing) {
          existing = el("p", "small-note");
          existing.setAttribute("data-existing-session", "");
          existing.appendChild(
            document.createTextNode(
              "Vous êtes déjà connecté. Vous pouvez continuer vers votre espace ou vous déconnecter."
            )
          );
          var existingLink = link(
            null,
            currentUser.role === "prestataire" ? "espace-prestataire" : "compte",
            " Ouvrir mon espace."
          );
          existing.appendChild(existingLink);
          form.parentElement.insertBefore(existing, form);
        }
      }

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        clearAlert(feedback);
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        var kind = form.getAttribute("data-signup");
        var conditionsField = form.elements.namedItem("conditions");
        var input = {
          prenom: formValue(form, "prenom"),
          nom: formValue(form, "nom"),
          email: formValue(form, "email"),
          password: formValue(form, "password"),
          confirmation: formValue(form, "confirmation"),
          phone: formValue(form, "phone"),
          businessName: formValue(form, "businessName"),
          category: formValue(form, "category"),
          governorate: formValue(form, "governorate"),
          city: formValue(form, "city"),
          zone: formValue(form, "zone"),
          description: formValue(form, "description"),
          conditions: Boolean(conditionsField && conditionsField.checked)
        };

        setFormBusy(form, true, "Création du compte…");
        var action =
          kind === "prestataire" ? S.signupProvider(input) : S.signupClient(input);

        action
          .then(function (result) {
            setFormBusy(form, false);
            if (!result.ok) {
              showAlert(feedback, result.error, "error");
              return;
            }
            S.flash(
              kind === "prestataire"
                ? "Compte prestataire de démonstration créé. Vous pouvez maintenant ajouter un service."
                : "Compte client de démonstration créé. Vous pouvez envoyer une demande de réservation.",
              "success"
            );
            window.location.href =
              kind === "prestataire" ? "espace-prestataire" : "compte";
          })
          .catch(function () {
            setFormBusy(form, false);
            showAlert(
              feedback,
              "La création du compte a échoué dans ce navigateur. Vérifiez que le stockage local est autorisé.",
              "error"
            );
          });
      });
    });
  }

  function focusRequestedSignup() {
    if (pageName() !== "inscription") {
      return;
    }
    var type = params.get("type");
    if (type !== "client" && type !== "prestataire") {
      return;
    }
    var panel = document.getElementById(type);
    if (!panel) {
      return;
    }
    panel.classList.add("account-panel--highlight");
    try {
      panel.focus({ preventScroll: true });
    } catch (error) {
      panel.focus();
    }
    if (typeof panel.scrollIntoView === "function") {
      panel.scrollIntoView({ block: "start" });
    }
    window.setTimeout(function () {
      panel.classList.remove("account-panel--highlight");
    }, 1800);
  }

  function initLogin() {
    var form = document.querySelector("[data-login]");
    if (!form) {
      return;
    }
    var feedback =
      form.querySelector("[data-form-feedback]") ||
      form.parentElement.querySelector("[data-form-feedback]");

    document.querySelectorAll("[data-fill-demo]").forEach(function (button) {
      button.addEventListener("click", function () {
        var email = form.elements.namedItem("email");
        var password = form.elements.namedItem("password");
        if (email) {
          email.value = button.getAttribute("data-email") || "";
        }
        if (password) {
          password.value = D.DEMO_PASSWORD;
        }
        var submit = form.querySelector('button[type="submit"]');
        if (submit) {
          submit.focus();
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearAlert(feedback);
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      setFormBusy(form, true, "Connexion…");
      S.login(formValue(form, "email"), formValue(form, "password"))
        .then(function (result) {
          setFormBusy(form, false);
          if (!result.ok) {
            showAlert(feedback, result.error, "error");
            return;
          }
          S.flash(
            "Connexion de démonstration réussie. Aucune vérification d’identité réelle n’a été effectuée.",
            "success"
          );
          var next = safeNext();
          window.location.href =
            next ||
            (result.user.role === "prestataire"
              ? "espace-prestataire"
              : "compte");
        })
        .catch(function () {
          setFormBusy(form, false);
          showAlert(
            feedback,
            "La connexion a échoué. Le chiffrement du navigateur ou le stockage local est peut-être indisponible.",
            "error"
          );
        });
    });
  }

  /* ------------------------------------------------------------------------
     Cartes de demande partagées
     ------------------------------------------------------------------------ */

  function createBookingItem(booking, context) {
    var item = el("article", "booking-request");
    var head = el("div", "booking-request__head");
    var heading = el("div");
    heading.appendChild(el("p", "booking-request__ref", "Réf. " + booking.reference));
    heading.appendChild(el("h3", null, booking.serviceTitle));
    heading.appendChild(
      el(
        "p",
        "booking-request__category",
        S.categoryName(booking.serviceCategory) || "Catégorie non renseignée"
      )
    );
    head.appendChild(heading);
    head.appendChild(statusBadge(booking.status));
    item.appendChild(head);

    var facts = el("dl", "booking-request__facts");
    function fact(label, value, href) {
      var wrap = el("div");
      wrap.appendChild(el("dt", null, label));
      var dd = el("dd");
      if (href) {
        dd.appendChild(link(null, href, value));
      } else {
        dd.textContent = value;
      }
      wrap.appendChild(dd);
      facts.appendChild(wrap);
    }
    if (context === "client") {
      fact("Prestataire", booking.providerName, "prestataire?id=" + encodeURIComponent(booking.providerId));
    } else {
      fact("Client", booking.clientName);
      fact("E-mail de contact", booking.clientEmail);
      if (booking.contactPhone) {
        fact("Téléphone", booking.contactPhone);
      }
      fact("Service", booking.serviceTitle, "prestataire?id=" + encodeURIComponent(booking.providerId));
    }
    fact("Date de l’événement", S.formatDate(booking.eventDate));
    fact("Lieu", booking.eventCity + ", " + booking.eventGovernorate);
    if (booking.guests) {
      fact("Invités", String(booking.guests));
    }
    fact("Prix indicatif", S.formatPrice({ price: booking.priceSnapshot, pricingUnit: booking.pricingUnit }));
    fact("Demande créée le", S.formatDateTime(booking.createdAt));
    item.appendChild(facts);

    if (booking.message) {
      var message = el("div", "booking-request__message");
      message.appendChild(el("strong", null, "Message du client"));
      message.appendChild(el("p", null, booking.message));
      item.appendChild(message);
    }

    if (booking.providerResponse) {
      var response = el("div", "booking-request__response");
      response.appendChild(el("strong", null, "Réponse du prestataire"));
      response.appendChild(el("p", null, booking.providerResponse));
      item.appendChild(response);
    }

    var actions = el("div", "booking-request__actions");
    if (context === "client") {
      if (booking.status === "pending") {
        var cancel = el("button", "btn btn--outline btn--sm", "Annuler la demande");
        cancel.type = "button";
        cancel.setAttribute("data-cancel-booking", booking.id);
        actions.appendChild(cancel);
      }
      actions.appendChild(
        link("text-link", "prestataire?id=" + encodeURIComponent(booking.providerId), "Voir le profil du prestataire")
      );
    } else if (booking.status === "pending") {
      var responseWrap = el("div", "response-field");
      var responseId = "response-" + booking.id;
      var responseLabel = el("label", null, "Réponse au client (facultatif)");
      responseLabel.setAttribute("for", responseId);
      var responseInput = el("textarea", null);
      responseInput.id = responseId;
      responseInput.maxLength = 1200;
      responseInput.placeholder = "Précisez les modalités ou la raison de votre réponse…";
      responseWrap.appendChild(responseLabel);
      responseWrap.appendChild(responseInput);
      actions.appendChild(responseWrap);

      var accept = el("button", "btn btn--primary btn--sm", "Accepter la demande");
      accept.type = "button";
      accept.setAttribute("data-respond-booking", booking.id);
      accept.setAttribute("data-decision", "accepted");
      var reject = el("button", "btn btn--outline btn--sm", "Refuser la demande");
      reject.type = "button";
      reject.setAttribute("data-respond-booking", booking.id);
      reject.setAttribute("data-decision", "rejected");
      var buttonRow = el("div", "booking-request__buttons");
      buttonRow.appendChild(accept);
      buttonRow.appendChild(reject);
      actions.appendChild(buttonRow);
    } else {
      actions.appendChild(
        el(
          "p",
          "small-note",
          "Demande traitée le " + S.formatDateTime(booking.decidedAt) + ". Aucun autre changement n’est autorisé."
        )
      );
    }
    item.appendChild(actions);

    var alertSlot = el("div", "booking-request__alert");
    alertSlot.hidden = true;
    alertSlot.setAttribute("data-booking-alert", booking.id);
    item.appendChild(alertSlot);

    return item;
  }

  function handleCancelClick(event, container, onDone, feedback) {
    var button = event.target.closest("[data-cancel-booking]");
    if (!button) {
      return false;
    }
    var booking = S.getBookingById(button.getAttribute("data-cancel-booking"));
    if (!booking) {
      return true;
    }
    var confirmed = window.confirm(
      "Annuler la demande " +
        booking.reference +
        " ?\n\nLe prestataire verra le statut « Annulée ». Cette action ne peut pas être annulée."
    );
    if (!confirmed) {
      return true;
    }
    var result = S.cancelBooking(currentUser.id, booking.id);
    if (!result.ok) {
      showAlert(container, result.error, "error");
      return true;
    }
    if (onDone) {
      onDone();
    }
    if (feedback) {
      showAlert(feedback, "La demande " + booking.reference + " est maintenant annulée.", "success");
    }
    return true;
  }

  /* ------------------------------------------------------------------------
     Espace client
     ------------------------------------------------------------------------ */

  function renderClientBookings(container, bookings, limit) {
    if (!container) {
      return;
    }
    container.textContent = "";
    var list = limit ? bookings.slice(0, limit) : bookings;
    if (!list.length) {
      container.appendChild(
        emptyPanel(
          "Aucune demande de réservation",
          "Explorez les services publiés puis envoyez une demande à un prestataire de démonstration.",
          "prestataires",
          "Découvrir les prestataires"
        )
      );
      return;
    }
    list.forEach(function (booking) {
      container.appendChild(createBookingItem(booking, "client"));
    });
  }

  function initClientDashboard() {
    var dashboard = document.querySelector("[data-client-dashboard]");
    if (!dashboard) {
      return;
    }
    var user = requireRole("client");
    if (!user) {
      return;
    }

    var bookings = S.bookingsForClient(user.id);
    var favorites = S.clientFavorites(user.id);
    var stats = {
      pending: bookings.filter(function (booking) {
        return booking.status === "pending";
      }).length,
      accepted: bookings.filter(function (booking) {
        return booking.status === "accepted";
      }).length,
      total: bookings.length,
      favorites: favorites.length
    };

    Array.prototype.forEach.call(dashboard.querySelectorAll("[data-user-name]"), function (node) {
      node.textContent = user.prenom + " " + user.nom;
    });
    Array.prototype.forEach.call(dashboard.querySelectorAll("[data-user-firstname]"), function (node) {
      node.textContent = user.prenom;
    });
    Array.prototype.forEach.call(dashboard.querySelectorAll("[data-user-email]"), function (node) {
      node.textContent = user.email;
    });
    var statMap = {
      pending: stats.pending,
      accepted: stats.accepted,
      total: stats.total,
      favorites: stats.favorites
    };
    Object.keys(statMap).forEach(function (key) {
      Array.prototype.forEach.call(
        dashboard.querySelectorAll('[data-stat="' + key + '"]'),
        function (node) {
          node.textContent = String(statMap[key]);
        }
      );
    });

    function updateBookingStats() {
      bookings = S.bookingsForClient(user.id);
      var nextStats = {
        pending: bookings.filter(function (booking) {
          return booking.status === "pending";
        }).length,
        accepted: bookings.filter(function (booking) {
          return booking.status === "accepted";
        }).length,
        total: bookings.length
      };
      Object.keys(nextStats).forEach(function (key) {
        Array.prototype.forEach.call(
          dashboard.querySelectorAll('[data-stat="' + key + '"]'),
          function (node) {
            node.textContent = String(nextStats[key]);
          }
        );
      });
      return bookings;
    }

    var profileForm = dashboard.querySelector("[data-client-profile]");
    if (profileForm) {
      var fields = {
        prenom: user.prenom,
        nom: user.nom,
        phone: user.phone || "",
        weddingDate: user.weddingDate || "",
        city: user.city || ""
      };
      Object.keys(fields).forEach(function (name) {
        var field = profileForm.elements.namedItem(name);
        if (field) {
          field.value = fields[name];
        }
      });
      var weddingDateField = profileForm.elements.namedItem("weddingDate");
      if (weddingDateField) {
        weddingDateField.min = S.todayString();
      }
      var feedback = profileForm.querySelector("[data-form-feedback]");
      profileForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearAlert(feedback);
        if (!profileForm.checkValidity()) {
          profileForm.reportValidity();
          return;
        }
        var result = S.updateClientProfile(user.id, {
          prenom: formValue(profileForm, "prenom"),
          nom: formValue(profileForm, "nom"),
          phone: formValue(profileForm, "phone"),
          weddingDate: formValue(profileForm, "weddingDate"),
          city: formValue(profileForm, "city")
        });
        if (!result.ok) {
          showAlert(feedback, result.error, "error");
          return;
        }
        showAlert(feedback, "Profil de démonstration mis à jour dans ce navigateur.", "success");
        currentUser = S.getSessionUser();
        Array.prototype.forEach.call(dashboard.querySelectorAll("[data-user-name]"), function (node) {
          node.textContent = currentUser.prenom + " " + currentUser.nom;
        });
        Array.prototype.forEach.call(dashboard.querySelectorAll("[data-user-firstname]"), function (node) {
          node.textContent = currentUser.prenom;
        });
      });
    }

    var bookingsContainer = dashboard.querySelector("[data-dashboard-bookings]");
    renderClientBookings(bookingsContainer, bookings, 3);
    if (bookingsContainer) {
      var bookingsFeedback = el("div", "form-feedback");
      bookingsFeedback.hidden = true;
      bookingsFeedback.setAttribute("data-dashboard-bookings-feedback", "");
      bookingsContainer.parentElement.insertBefore(bookingsFeedback, bookingsContainer);
      bookingsContainer.addEventListener("click", function (event) {
        handleCancelClick(
          event,
          bookingsContainer,
          function () {
            renderClientBookings(bookingsContainer, updateBookingStats(), 3);
          },
          bookingsFeedback
        );
      });
    }

    var favoritesContainer = dashboard.querySelector("[data-client-favorites]");
    if (favoritesContainer) {
      favoritesContainer.textContent = "";
      if (!favorites.length) {
        favoritesContainer.appendChild(
          emptyPanel(
            "Aucun favori",
            "Ouvrez un profil prestataire de démonstration et utilisez le bouton « Ajouter aux favoris ».",
            "prestataires",
            "Parcourir les profils"
          )
        );
      } else {
        var favoriteList = el("ul", "favorite-list");
        favorites.forEach(function (favorite) {
          var provider = S.getProviderById(favorite.providerId);
          if (!provider) {
            return;
          }
          var item = el("li", "favorite-item");
          var image = document.createElement("img");
          var favoriteService = S.providerServices(provider.id)[0];
          var favoriteCategory =
            favoriteService && D.CATEGORY_BY_SLUG[favoriteService.category];
          image.src =
            (favoriteService && favoriteService.image) ||
            (favoriteCategory && favoriteCategory.image) ||
            D.CATEGORY_BY_SLUG["autres-services"].image;
          image.alt = "";
          image.width = 800;
          image.height = 600;
          item.appendChild(image);
          var content = el("div", "favorite-item__content");
          content.appendChild(
            link("favorite-item__title", "prestataire?id=" + encodeURIComponent(provider.id), provider.businessName)
          );
          content.appendChild(el("span", null, provider.city + ", " + provider.governorate));
          item.appendChild(content);
          var remove = el("button", "btn btn--outline btn--sm", "Retirer");
          remove.type = "button";
          remove.setAttribute("data-remove-favorite", provider.id);
          item.appendChild(remove);
          favoriteList.appendChild(item);
        });
        favoritesContainer.appendChild(favoriteList);
        favoritesContainer.addEventListener("click", function (event) {
          var button = event.target.closest("[data-remove-favorite]");
          if (!button) {
            return;
          }
          var result = S.toggleFavorite(user.id, button.getAttribute("data-remove-favorite"));
          if (result.ok) {
            S.flash("Le favori a été retiré.", "info");
            window.location.reload();
          }
        });
      }
    }
  }

  function initClientBookingsPage() {
    var container = document.querySelector("[data-client-bookings-full]");
    if (!container) {
      return;
    }
    var user = requireRole("client");
    if (!user) {
      return;
    }
    var filter = document.querySelector("[data-booking-filter]");
    var feedback = document.querySelector("[data-bookings-feedback]");

    function render() {
      var bookings = S.bookingsForClient(user.id);
      var value = filter ? filter.value : "";
      if (value) {
        bookings = bookings.filter(function (booking) {
          return booking.status === value;
        });
      }
      clearAlert(feedback);
      renderClientBookings(container, bookings, 0);
      if (!bookings.length && value && filter) {
        container.textContent = "";
        container.appendChild(
          emptyPanel(
            "Aucune demande pour ce statut",
            "Choisissez un autre filtre ou consultez toutes les demandes.",
            "mes-reservations",
            "Voir toutes les demandes"
          )
        );
      }
    }

    if (filter) {
      filter.addEventListener("change", render);
    }
    container.addEventListener("click", function (event) {
      handleCancelClick(event, container, render, feedback);
    });
    render();
  }

  /* ------------------------------------------------------------------------
     Espace prestataire
     ------------------------------------------------------------------------ */

  function renderProviderRequests(container, bookings, limit) {
    if (!container) {
      return;
    }
    container.textContent = "";
    var list = limit ? bookings.slice(0, limit) : bookings;
    if (!list.length) {
      container.appendChild(
        emptyPanel(
          "Aucune demande reçue",
          "Les demandes envoyées par les clients de démonstration apparaîtront ici. Vous pourrez les accepter ou les refuser.",
          "mes-services",
          "Gérer mes services"
        )
      );
      return;
    }
    list.forEach(function (booking) {
      container.appendChild(createBookingItem(booking, "provider"));
    });
  }

  function bindProviderBookingResponses(container, user, onSuccess, successFeedback) {
    if (!container) {
      return;
    }
    container.addEventListener("click", function (event) {
      var button = event.target.closest("[data-respond-booking]");
      if (!button) {
        return;
      }
      var bookingId = button.getAttribute("data-respond-booking");
      var decision = button.getAttribute("data-decision");
      var item = button.closest(".booking-request");
      var responseField = item ? item.querySelector("textarea") : null;
      var alertSlot = item ? item.querySelector("[data-booking-alert]") : null;
      var booking = S.getBookingById(bookingId);
      if (!booking) {
        return;
      }
      if (decision === "accepted") {
        var confirmed = window.confirm(
          "Accepter la demande " +
            booking.reference +
            " ?\n\nLe client verra le statut « Acceptée ». Vérifiez qu’aucune autre demande acceptée ne concerne le même service à la même date."
        );
        if (!confirmed) {
          return;
        }
      }
      var result = S.respondBooking(
        user.id,
        bookingId,
        decision,
        responseField ? responseField.value : ""
      );
      if (!result.ok) {
        showAlert(alertSlot, result.error, "error");
        return;
      }
      if (onSuccess) {
        onSuccess();
      }
      showAlert(
        successFeedback,
        decision === "accepted"
          ? "La demande " + booking.reference + " est acceptée. Le client verra ce statut dans son espace."
          : "La demande " + booking.reference + " est refusée. Le client verra ce statut dans son espace.",
        "success"
      );
    });
  }

  function initProviderDashboard() {
    var dashboard = document.querySelector("[data-provider-dashboard]");
    if (!dashboard) {
      return;
    }
    var user = requireRole("prestataire");
    if (!user) {
      return;
    }
    var provider = S.getProviderByUserId(user.id);
    var root = dashboard.querySelector("[data-provider-root]");
    if (!provider) {
      if (root) {
        root.textContent = "";
        root.appendChild(
          emptyPanel(
            "Profil professionnel introuvable",
            "Ce compte de démonstration n’a pas de profil prestataire associé. Réinitialisez la démonstration ou créez un nouveau compte prestataire.",
            "inscription?type=prestataire",
            "Créer un compte prestataire"
          )
        );
      }
      return;
    }

    var services = S.providerServices(provider.id);
    var bookings = S.bookingsForProvider(provider.id);
    var pending = bookings.filter(function (booking) {
      return booking.status === "pending";
    }).length;
    var accepted = bookings.filter(function (booking) {
      return booking.status === "accepted";
    }).length;

    Array.prototype.forEach.call(dashboard.querySelectorAll("[data-provider-name]"), function (node) {
      node.textContent = provider.businessName;
    });
    Array.prototype.forEach.call(dashboard.querySelectorAll("[data-user-name]"), function (node) {
      node.textContent = user.prenom + " " + user.nom;
    });
    Array.prototype.forEach.call(dashboard.querySelectorAll("[data-user-email]"), function (node) {
      node.textContent = user.email;
    });
    var stats = {
      services: services.filter(function (service) {
        return service.status === "published";
      }).length,
      drafts: services.filter(function (service) {
        return service.status !== "published";
      }).length,
      pending: pending,
      accepted: accepted
    };
    Object.keys(stats).forEach(function (key) {
      Array.prototype.forEach.call(
        dashboard.querySelectorAll('[data-stat="' + key + '"]'),
        function (node) {
          node.textContent = String(stats[key]);
        }
      );
    });

    var statusNode = dashboard.querySelector("[data-provider-status]");
    if (statusNode) {
      statusNode.textContent = provider.published ? "Profil publié" : "Profil non publié";
      statusNode.className =
        "status " + (provider.published ? "status--accepted" : "status--cancelled");
    }
    var publicLink = dashboard.querySelector("[data-provider-public-link]");
    if (publicLink) {
      if (provider.published && stats.services > 0) {
        publicLink.href = "prestataire?id=" + encodeURIComponent(provider.id);
        publicLink.hidden = false;
      } else {
        publicLink.hidden = true;
      }
    }

    var profileForm = dashboard.querySelector("[data-provider-profile]");
    if (profileForm) {
      governorateOptions(profileForm.elements.namedItem("governorate"), provider.governorate);
      var values = {
        businessName: provider.businessName,
        description: provider.description || "",
        city: provider.city || "",
        zone: provider.zone || "",
        phone: provider.phone || ""
      };
      Object.keys(values).forEach(function (name) {
        var field = profileForm.elements.namedItem(name);
        if (field) {
          field.value = values[name];
        }
      });
      var publishedField = profileForm.elements.namedItem("published");
      if (publishedField) {
        publishedField.checked = Boolean(provider.published);
      }
      var feedback = profileForm.querySelector("[data-form-feedback]");
      profileForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearAlert(feedback);
        if (!profileForm.checkValidity()) {
          profileForm.reportValidity();
          return;
        }
        var result = S.updateProvider(user.id, {
          businessName: formValue(profileForm, "businessName"),
          description: formValue(profileForm, "description"),
          governorate: formValue(profileForm, "governorate"),
          city: formValue(profileForm, "city"),
          zone: formValue(profileForm, "zone"),
          phone: formValue(profileForm, "phone"),
          published: publishedField ? publishedField.checked : true
        });
        if (!result.ok) {
          showAlert(feedback, result.error, "error");
          return;
        }
        showAlert(feedback, "Profil professionnel mis à jour dans ce navigateur.", "success");
        provider = result.provider;
        if (statusNode) {
          statusNode.textContent = provider.published ? "Profil publié" : "Profil non publié";
          statusNode.className =
            "status " + (provider.published ? "status--accepted" : "status--cancelled");
        }
        if (publicLink) {
          var currentServices = S.providerServices(provider.id);
          var currentPublished = currentServices.filter(function (service) {
            return service.status === "published";
          }).length;
          stats.services = currentPublished;
          stats.drafts = currentServices.length - currentPublished;
          Array.prototype.forEach.call(
            dashboard.querySelectorAll('[data-stat="services"]'),
            function (node) {
              node.textContent = String(stats.services);
            }
          );
          Array.prototype.forEach.call(
            dashboard.querySelectorAll('[data-stat="drafts"]'),
            function (node) {
              node.textContent = String(stats.drafts);
            }
          );
          publicLink.hidden = !(provider.published && currentPublished > 0);
          publicLink.href = "prestataire?id=" + encodeURIComponent(provider.id);
        }
      });
    }

    var requestsContainer = dashboard.querySelector("[data-dashboard-requests]");
    renderProviderRequests(requestsContainer, bookings, 3);
    if (requestsContainer) {
      var requestsFeedback = el("div", "form-feedback");
      requestsFeedback.hidden = true;
      requestsFeedback.setAttribute("data-dashboard-feedback", "");
      requestsContainer.parentElement.insertBefore(requestsFeedback, requestsContainer);
      bindProviderBookingResponses(
        requestsContainer,
        user,
        function () {
          bookings = S.bookingsForProvider(provider.id);
          pending = bookings.filter(function (booking) {
            return booking.status === "pending";
          }).length;
          accepted = bookings.filter(function (booking) {
            return booking.status === "accepted";
          }).length;
          Array.prototype.forEach.call(
            dashboard.querySelectorAll('[data-stat="pending"]'),
            function (node) {
              node.textContent = String(pending);
            }
          );
          Array.prototype.forEach.call(
            dashboard.querySelectorAll('[data-stat="accepted"]'),
            function (node) {
              node.textContent = String(accepted);
            }
          );
          renderProviderRequests(requestsContainer, bookings, 3);
        },
        requestsFeedback
      );
    }
  }

  function initProviderServices() {
    var container = document.querySelector("[data-provider-services]");
    if (!container) {
      return;
    }
    var user = requireRole("prestataire");
    if (!user) {
      return;
    }
    var provider = S.getProviderByUserId(user.id);
    var feedback = document.querySelector("[data-services-feedback]");
    var count = document.querySelector("[data-services-count]");

    function render() {
      if (!provider) {
        container.textContent = "";
        container.appendChild(
          emptyPanel(
            "Profil prestataire introuvable",
            "Réinitialisez la démonstration ou créez un nouveau compte prestataire.",
            "inscription?type=prestataire",
            "Créer un compte"
          )
        );
        return;
      }
      var services = S.providerServices(provider.id);
      if (count) {
        count.textContent =
          services.length +
          " service" +
          (services.length > 1 ? "s" : "") +
          " dans cet espace de démonstration";
      }
      container.textContent = "";
      if (!services.length) {
        container.appendChild(
          emptyPanel(
            "Aucun service pour le moment",
            "Créez un premier service, enregistrez-le en brouillon ou publiez-le pour le rendre visible dans le catalogue.",
            "ajouter-service",
            "Ajouter un service"
          )
        );
        return;
      }
      var list = el("div", "service-manage-list");
      services
        .slice()
        .sort(function (a, b) {
          return String(b.updatedAt).localeCompare(String(a.updatedAt));
        })
        .forEach(function (service) {
          var item = el("article", "service-manage-item");
          var media = el("div", "service-manage-item__media");
          var image = document.createElement("img");
          image.src = service.image || D.CATEGORY_BY_SLUG[service.category].image;
          image.alt = "";
          image.width = 800;
          image.height = 600;
          image.loading = "lazy";
          media.appendChild(image);
          item.appendChild(media);

          var content = el("div", "service-manage-item__content");
          var head = el("div", "service-manage-item__head");
          var heading = el("div");
          heading.appendChild(el("p", "service-manage-item__category", S.categoryName(service.category)));
          heading.appendChild(el("h3", null, service.title));
          head.appendChild(heading);
          head.appendChild(serviceStatusBadge(service.status));
          content.appendChild(head);
          content.appendChild(el("p", "service-manage-item__price", S.formatPrice(service)));
          content.appendChild(
            el(
              "p",
              "small-note",
              "Mis à jour le " +
                S.formatDateTime(service.updatedAt) +
                (service.demo ? " — service d’exemple fourni avec la démonstration." : "")
            )
          );
          var actions = el("div", "service-manage-item__actions");
          actions.appendChild(
            link("btn btn--outline btn--sm", "ajouter-service?id=" + encodeURIComponent(service.id), "Modifier")
          );
          var toggle = el(
            "button",
            "btn btn--ghost btn--sm",
            service.status === "published" ? "Dépublier" : "Publier"
          );
          toggle.type = "button";
          toggle.setAttribute("data-service-toggle", service.id);
          toggle.setAttribute("data-next-status", service.status === "published" ? "draft" : "published");
          actions.appendChild(toggle);
          var remove = el("button", "btn btn--ghost btn--sm btn--danger-text", "Supprimer");
          remove.type = "button";
          remove.setAttribute("data-service-delete", service.id);
          actions.appendChild(remove);
          content.appendChild(actions);
          item.appendChild(content);
          list.appendChild(item);
        });
      container.appendChild(list);
    }

    container.addEventListener("click", function (event) {
      var toggle = event.target.closest("[data-service-toggle]");
      if (toggle) {
        var nextStatus = toggle.getAttribute("data-next-status");
        var id = toggle.getAttribute("data-service-toggle");
        var result = S.setServiceStatus(user.id, id, nextStatus);
        if (!result.ok) {
          showAlert(feedback, result.error, "error");
          return;
        }
        render();
        showAlert(
          feedback,
          nextStatus === "published"
            ? "Le service est publié et visible dans le catalogue de démonstration."
            : "Le service est repassé en brouillon et n’apparaît plus publiquement.",
          "success"
        );
        return;
      }

      var remove = event.target.closest("[data-service-delete]");
      if (remove) {
        var service = S.getServiceById(remove.getAttribute("data-service-delete"));
        if (!service) {
          return;
        }
        var confirmed = window.confirm(
          "Supprimer « " +
            service.title +
            " » ?\n\nLe service ne sera plus visible. Les demandes déjà reçues conservent leur titre et leur historique."
        );
        if (!confirmed) {
          return;
        }
        var deletion = S.deleteService(user.id, service.id);
        if (!deletion.ok) {
          showAlert(feedback, deletion.error, "error");
          return;
        }
        render();
        showAlert(
          feedback,
          "Le service a été retiré de la gestion. Les demandes existantes restent dans l’historique.",
          "success"
        );
      }
    });

    render();
  }

  /* ------------------------------------------------------------------------
     Formulaire de service
     ------------------------------------------------------------------------ */

  function initServiceForm() {
    var form = document.querySelector("[data-service-form]");
    if (!form) {
      return;
    }
    var user = requireRole("prestataire");
    if (!user) {
      return;
    }
    var provider = S.getProviderByUserId(user.id);
    if (!provider) {
      return;
    }
    var serviceId = params.get("id");
    var existing = serviceId ? S.getServiceById(serviceId) : null;
    var heading = document.querySelector("[data-service-form-title]");
    var intro = document.querySelector("[data-service-form-intro]");
    var feedback = form.querySelector("[data-form-feedback]");
    var submit = form.querySelector('button[type="submit"]');

    if (serviceId && (!existing || existing.deletedAt || existing.providerId !== provider.id)) {
      var section = form.closest("[data-service-form-section]") || form.parentElement;
      section.textContent = "";
      section.appendChild(
        emptyPanel(
          "Service introuvable",
          "Ce service n’existe pas, a été supprimé ou appartient à un autre prestataire.",
          "mes-services",
          "Retour à mes services"
        )
      );
      return;
    }

    categoryOptions(form.elements.namedItem("category"), existing ? existing.category : "");
    governorateOptions(
      form.elements.namedItem("governorate"),
      existing ? existing.governorate : provider.governorate
    );
    fillSelect(
      form.elements.namedItem("pricingUnit"),
      D.PRICING_UNITS,
      "value",
      "label",
      existing ? existing.pricingUnit : "forfait"
    );
    var imageSelect = form.elements.namedItem("image");
    fillSelect(
      imageSelect,
      D.ILLUSTRATIONS,
      "value",
      "label",
      existing ? existing.image : ""
    );
    if (imageSelect) {
      var categoryImageOption = document.createElement("option");
      categoryImageOption.value = "";
      categoryImageOption.textContent = "Illustration de la catégorie";
      imageSelect.insertBefore(categoryImageOption, imageSelect.firstChild);
    }

    var values = {
      title: existing ? existing.title : "",
      description: existing ? existing.description : "",
      city: existing ? existing.city : provider.city,
      zone: existing ? existing.zone : provider.zone,
      price: existing && existing.price !== null ? String(existing.price) : "",
      availabilityNote: existing ? existing.availabilityNote || "" : ""
    };
    Object.keys(values).forEach(function (name) {
      var field = form.elements.namedItem(name);
      if (field) {
        field.value = values[name];
      }
    });
    var statusValue = existing ? existing.status : "draft";
    var statusFields = form.querySelectorAll('input[name="status"]');
    Array.prototype.forEach.call(statusFields, function (field) {
      field.checked = field.value === statusValue;
    });

    if (existing) {
      if (heading) {
        heading.textContent = "Modifier le service";
      }
      if (intro) {
        intro.textContent =
          "Modifiez les informations de votre service de démonstration. Les changements sont enregistrés dans ce navigateur.";
      }
      if (submit) {
        submit.textContent = "Enregistrer les modifications";
      }
      document.title = "Modifier un service — 3aresli";
    }

    var categoryField = form.elements.namedItem("category");
    var imageField = form.elements.namedItem("image");
    if (categoryField && imageField) {
      categoryField.addEventListener("change", function () {
        var category = D.CATEGORY_BY_SLUG[categoryField.value];
        if (category) {
          imageField.value = category.image;
        }
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearAlert(feedback);
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var statusField = form.querySelector('input[name="status"]:checked');
      var input = {
        title: formValue(form, "title"),
        category: formValue(form, "category"),
        description: formValue(form, "description"),
        governorate: formValue(form, "governorate"),
        city: formValue(form, "city"),
        zone: formValue(form, "zone"),
        price: formValue(form, "price"),
        pricingUnit: formValue(form, "pricingUnit"),
        availabilityNote: formValue(form, "availabilityNote"),
        image: formValue(form, "image"),
        status: statusField ? statusField.value : "draft"
      };

      setFormBusy(form, true, "Enregistrement…");
      var result = existing
        ? S.updateService(user.id, existing.id, input)
        : S.createService(user.id, input);

      setFormBusy(form, false);
      if (!result.ok) {
        showAlert(feedback, result.error, "error");
        return;
      }
      S.flash(
        existing
          ? "Le service a été mis à jour dans la démonstration locale."
          : "Le service a été créé dans la démonstration locale. Statut : " +
              (result.service.status === "published" ? "publié." : "brouillon."),
        "success"
      );
      window.location.href = "mes-services";
    });
  }

  function initProviderRequestsPage() {
    var container = document.querySelector("[data-provider-requests-full]");
    if (!container) {
      return;
    }
    var user = requireRole("prestataire");
    if (!user) {
      return;
    }
    var provider = S.getProviderByUserId(user.id);
    if (!provider) {
      return;
    }
    var filter = document.querySelector("[data-booking-filter]");
    var feedback = document.querySelector("[data-bookings-feedback]");

    function render() {
      var bookings = S.bookingsForProvider(provider.id);
      var value = filter ? filter.value : "";
      if (value) {
        bookings = bookings.filter(function (booking) {
          return booking.status === value;
        });
      }
      clearAlert(feedback);
      if (!bookings.length) {
        container.textContent = "";
        container.appendChild(
          emptyPanel(
            value ? "Aucune demande pour ce statut" : "Aucune demande reçue",
            value
              ? "Choisissez un autre filtre pour consulter les autres demandes."
              : "Les demandes adressées à votre profil de démonstration apparaîtront ici.",
            value ? "demandes-recues" : "mes-services",
            value ? "Voir toutes les demandes" : "Gérer mes services"
          )
        );
        return;
      }
      renderProviderRequests(container, bookings, 0);
    }

    if (filter) {
      filter.addEventListener("change", render);
    }

    bindProviderBookingResponses(container, user, render, feedback);

    render();
  }

  /* ------------------------------------------------------------------------
     Demande de réservation
     ------------------------------------------------------------------------ */

  function initBookingPage() {
    var form = document.querySelector("[data-booking-request-form]");
    if (!form) {
      return;
    }
    var user = requireRole("client");
    if (!user) {
      return;
    }
    var serviceId = params.get("service");
    var service = serviceId ? S.getServiceById(serviceId) : null;
    var provider = service ? S.getProviderById(service.providerId) : null;
    var root = document.querySelector("[data-booking-request-root]");

    if (
      !service ||
      service.deletedAt ||
      service.status !== "published" ||
      !provider ||
      !provider.published
    ) {
      if (root) {
        root.textContent = "";
        root.appendChild(
          emptyPanel(
            "Service indisponible",
            "Ce service n’est pas publié ou n’existe plus. Choisissez une autre offre dans le catalogue de démonstration.",
            "prestataires",
            "Voir les services disponibles"
          )
        );
      }
      return;
    }

    var summaryProvider = document.querySelector("[data-summary-provider]");
    var summaryService = document.querySelector("[data-summary-service]");
    var summaryPrice = document.querySelector("[data-summary-price]");
    var summaryLocation = document.querySelector("[data-summary-location]");
    if (summaryProvider) {
      summaryProvider.textContent = provider.businessName;
    }
    if (summaryService) {
      summaryService.textContent = service.title;
    }
    if (summaryPrice) {
      summaryPrice.textContent = S.formatPrice(service);
    }
    if (summaryLocation) {
      summaryLocation.textContent =
        service.city + ", " + service.governorate + " — " + S.categoryName(service.category);
    }

    var fields = {
      contactName: user.prenom + " " + user.nom,
      contactEmail: user.email,
      contactPhone: user.phone || "",
      eventDate: user.weddingDate || "",
      eventCity: user.city || "",
      eventGovernorate: user.city && D.GOVERNORATES.indexOf(user.city) !== -1 ? user.city : ""
    };
    Object.keys(fields).forEach(function (name) {
      var field = form.elements.namedItem(name);
      if (field) {
        field.value = fields[name];
      }
    });
    governorateOptions(form.elements.namedItem("eventGovernorate"), fields.eventGovernorate);
    var dateField = form.elements.namedItem("eventDate");
    if (dateField) {
      dateField.min = S.todayString();
    }

    var review = document.querySelector("[data-booking-review]");
    var reviewList = document.querySelector("[data-review-list]");
    var success = document.querySelector("[data-booking-success]");
    var feedback = form.querySelector("[data-form-feedback]");

    function labelForGovernorate(value) {
      return value || "Non renseigné";
    }

    function buildReview() {
      if (!reviewList) {
        return;
      }
      reviewList.textContent = "";
      [
        ["Prestataire", provider.businessName],
        ["Service", service.title],
        ["Date de l’événement", S.formatDate(formValue(form, "eventDate"))],
        [
          "Lieu",
          formValue(form, "eventCity") + ", " + labelForGovernorate(formValue(form, "eventGovernorate"))
        ],
        [
          "Invités",
          formValue(form, "guests") ? formValue(form, "guests") + " personne(s)" : "Non précisé"
        ],
        ["Prix indicatif", S.formatPrice(service)],
        ["Contact", formValue(form, "contactName") + " — " + formValue(form, "contactEmail")]
      ].forEach(function (row) {
        var item = el("div");
        item.appendChild(el("dt", null, row[0]));
        item.appendChild(el("dd", null, row[1]));
        reviewList.appendChild(item);
      });
      var message = formValue(form, "message");
      var messageRow = el("div");
      messageRow.appendChild(el("dt", null, "Message"));
      messageRow.appendChild(el("dd", null, message || "Aucun message complémentaire"));
      reviewList.appendChild(messageRow);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearAlert(feedback);
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      buildReview();
      form.hidden = true;
      if (review) {
        review.hidden = false;
        review.focus();
      }
    });

    var modify = document.querySelector("[data-booking-modify]");
    if (modify) {
      modify.addEventListener("click", function () {
        if (review) {
          review.hidden = true;
        }
        form.hidden = false;
        var first = form.querySelector("input, select, textarea");
        if (first) {
          first.focus();
        }
      });
    }

    var confirmButton = document.querySelector("[data-booking-confirm]");
    if (confirmButton) {
      confirmButton.addEventListener("click", function () {
        confirmButton.disabled = true;
        confirmButton.textContent = "Enregistrement…";
        var result = S.createBooking(user.id, {
          serviceId: service.id,
          eventDate: formValue(form, "eventDate"),
          eventGovernorate: formValue(form, "eventGovernorate"),
          eventCity: formValue(form, "eventCity"),
          eventLocation: formValue(form, "eventLocation"),
          guests: formValue(form, "guests"),
          message: formValue(form, "message"),
          contactName: formValue(form, "contactName"),
          contactEmail: formValue(form, "contactEmail"),
          contactPhone: formValue(form, "contactPhone")
        });
        if (!result.ok) {
          confirmButton.disabled = false;
          confirmButton.textContent = "Confirmer l’envoi de la demande";
          if (review) {
            review.hidden = true;
          }
          form.hidden = false;
          showAlert(feedback, result.error, "error");
          return;
        }
        if (review) {
          review.hidden = true;
        }
        if (success) {
          success.hidden = false;
          var reference = success.querySelector("[data-success-reference]");
          if (reference) {
            reference.textContent = result.booking.reference;
          }
          var summary = success.querySelector("[data-success-summary]");
          if (summary) {
            summary.textContent =
              service.title +
              " chez " +
              provider.businessName +
              " — " +
              S.formatDate(result.booking.eventDate) +
              ", " +
              result.booking.eventCity +
              ".";
          }
          success.focus();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Initialisation
     ------------------------------------------------------------------------ */

  function showStorageError() {
    var main = document.querySelector("main");
    if (!main) {
      return;
    }
    var wrap = el("div", "container flash-region");
    var alert = el(
      "div",
      "alert alert--error",
      "Le stockage local est indisponible dans ce navigateur. Les comptes, services et demandes de démonstration ne peuvent pas fonctionner. Autorisez le stockage local ou ouvrez le site dans un navigateur récent."
    );
    alert.setAttribute("role", "alert");
    wrap.appendChild(alert);
    main.insertBefore(wrap, main.firstChild);
  }

  function initFeaturedServices() {
    var grid = document.querySelector("[data-featured-services]");
    if (!grid) {
      return;
    }
    var desiredCategories = [
      "salles-de-mariage",
      "traiteurs",
      "photographes",
      "decoration",
      "musique-dj",
      "robes-de-mariee"
    ];
    var services = S.publicServices();
    var picked = [];
    desiredCategories.forEach(function (slug) {
      var match = services.find(function (service) {
        return service.category === slug && S.getProviderById(service.providerId);
      });
      if (match) {
        picked.push({ service: match, provider: S.getProviderById(match.providerId) });
      }
    });
    if (!picked.length) {
      picked = services
        .slice(0, 6)
        .map(function (service) {
          return { service: service, provider: S.getProviderById(service.providerId) };
        })
        .filter(function (entry) {
          return Boolean(entry.provider);
        });
    }
    grid.textContent = "";
    picked.forEach(function (entry) {
      grid.appendChild(createServiceCard(entry));
    });
  }

  function init() {
    if (!S.storageAvailable) {
      showStorageError();
      return;
    }
    currentUser = S.getSessionUser();
    setupFlash();
    setupAccountNav();
    initFeaturedServices();
    initCatalog();
    initProfile();
    initSignup();
    focusRequestedSignup();
    initLogin();
    initClientDashboard();
    initClientBookingsPage();
    initProviderDashboard();
    initProviderServices();
    initServiceForm();
    initProviderRequestsPage();
    initBookingPage();

    var notices = document.querySelectorAll("[data-if-session]");
    Array.prototype.forEach.call(notices, function (notice) {
      notice.hidden = !currentUser;
    });
    var guestNotices = document.querySelectorAll("[data-if-guest]");
    Array.prototype.forEach.call(guestNotices, function (notice) {
      notice.hidden = Boolean(currentUser);
    });
  }

  S.ready
    .then(init)
    .catch(function () {
      showStorageError();
    });
})();
