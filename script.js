/* ==========================================================================
   3aresli — scripts communs
   Navigation, filtres de démonstration, galerie, fenêtre de réservation,
   formulaires de démonstration et choix du type de compte.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  var today = new Date();
  var localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

  function replaceUrl(params) {
    try {
      var query = params.toString();
      var nextUrl = query ? window.location.pathname + "?" + query : window.location.pathname;
      window.history.replaceState(null, "", nextUrl);
    } catch (error) {
      /* Le site peut être ouvert directement en local : l'URL n'a alors pas besoin d'être modifiée. */
    }
  }

  /* ------------------------------------------------------------------------
     Année du pied de page
     ------------------------------------------------------------------------ */

  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  /* ------------------------------------------------------------------------
     Contenu éditorial (pied de page, contact)
     Les textes viennent de `site-content.js`. L’espace d’administration peut
     enregistrer un aperçu local dans ce navigateur ; la version publiée reste
     `site-content.js`, à remplacer puis à redéployer.
     ------------------------------------------------------------------------ */

  var CONTENT_STORAGE_KEY = "3aresli.siteContent";

  function readContentOverrides() {
    try {
      var raw = window.localStorage.getItem(CONTENT_STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function applySiteContent() {
    var defaults = window.THREE_ARESLI_CONTENT || {};
    var overrides = readContentOverrides();
    var settings = Object.assign({}, defaults, overrides);
    var hasValue = false;

    document.querySelectorAll("[data-content]").forEach(function (element) {
      var key = element.getAttribute("data-content");
      var value = settings[key];
      if (typeof value !== "string" || !value.trim()) {
        return;
      }
      hasValue = true;
      element.textContent = value;

      var hrefKind = element.getAttribute("data-content-href");
      if (hrefKind === "mailto") {
        element.setAttribute("href", "mailto:" + value.trim());
      } else if (hrefKind === "tel") {
        element.setAttribute("href", "tel:" + value.replace(/[^\d+]/g, ""));
      }
    });

    if (hasValue) {
      document.documentElement.setAttribute("data-site-content", "ready");
    }
  }

  applySiteContent();

  /* ------------------------------------------------------------------------
     En-tête, ombre au défilement et menu mobile
     ------------------------------------------------------------------------ */

  var header = document.querySelector("[data-header]");
  var navToggle = document.querySelector("[data-nav-toggle]");

  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  if (header && navToggle) {
    var closeNav = function (returnFocus) {
      if (!header.classList.contains("is-open")) {
        return;
      }
      header.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      if (returnFocus) {
        navToggle.focus();
      }
    };

    navToggle.addEventListener("click", function () {
      var isOpen = header.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("nav-open", isOpen);
    });

    header.querySelectorAll(".site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeNav(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (header.classList.contains("is-open") && !header.contains(event.target)) {
        closeNav(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeNav(true);
      }
    });

    var desktopQuery = window.matchMedia("(min-width: 921px)");
    var handleDesktop = function (event) {
      if (event.matches) {
        closeNav(false);
      }
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktop);
    }
  }

  /* ------------------------------------------------------------------------
     Dates minimales des champs de type date
     ------------------------------------------------------------------------ */

  document.querySelectorAll('input[type="date"]').forEach(function (input) {
    if (!input.min) {
      input.min = localToday;
    }
  });

  /* ------------------------------------------------------------------------
     Filtres de la page prestataires (démonstration côté navigateur)
     ------------------------------------------------------------------------ */

  var filterForm = document.querySelector("[data-filters]");

  if (filterForm) {
    var grid = document.querySelector("[data-provider-grid]");
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-provider-card]"));
    var countElement = document.querySelector("[data-results-count]");
    var emptyState = document.querySelector("[data-empty-state]");
    var params = new URLSearchParams(window.location.search);

    var categorySelect = filterForm.elements.namedItem("categorie");
    var citySelect = filterForm.elements.namedItem("ville");
    var priceSelect = filterForm.elements.namedItem("budget");
    var availabilitySelect = filterForm.elements.namedItem("disponibilite");

    var hasOption = function (select, value) {
      if (!select || !value) {
        return false;
      }
      return Array.prototype.some.call(select.options, function (option) {
        return option.value === value;
      });
    };

    var applyInitialParams = function () {
      if (hasOption(categorySelect, params.get("categorie"))) {
        categorySelect.value = params.get("categorie");
      }
      if (hasOption(citySelect, params.get("ville"))) {
        citySelect.value = params.get("ville");
      }
      if (hasOption(priceSelect, params.get("budget"))) {
        priceSelect.value = params.get("budget");
      }
      if (hasOption(availabilitySelect, params.get("disponibilite"))) {
        availabilitySelect.value = params.get("disponibilite");
      }
    };

    var applyFilters = function (updateUrl) {
      var category = categorySelect ? categorySelect.value : "";
      var city = citySelect ? citySelect.value : "";
      var price = priceSelect ? priceSelect.value : "";
      var availability = availabilitySelect ? availabilitySelect.value : "";
      var visible = 0;

      cards.forEach(function (card) {
        var cardPrice = Number(card.getAttribute("data-price") || 0);
        var priceMatches = true;

        if (price === "moins-1000") {
          priceMatches = cardPrice > 0 && cardPrice < 1000;
        } else if (price === "1000-1500") {
          priceMatches = cardPrice >= 1000 && cardPrice <= 1500;
        } else if (price === "plus-1500") {
          priceMatches = cardPrice > 1500;
        } else if (price === "non-communique") {
          priceMatches = cardPrice === 0;
        }

        var isVisible =
          (!category || card.getAttribute("data-category") === category) &&
          (!city || card.getAttribute("data-city") === city) &&
          priceMatches &&
          (!availability || card.getAttribute("data-availability") === availability);

        card.hidden = !isVisible;

        if (isVisible) {
          visible += 1;
        }
      });

      if (countElement) {
        countElement.textContent =
          visible +
          " fiche" +
          (visible > 1 ? "s" : "") +
          " d’exemple affichée" +
          (visible > 1 ? "s" : "") +
          " sur " +
          cards.length;
      }

      if (emptyState) {
        emptyState.hidden = visible !== 0;
      }

      if (grid) {
        grid.hidden = visible === 0;
      }

      if (updateUrl) {
        var next = new URLSearchParams();
        if (category) {
          next.set("categorie", category);
        }
        if (city) {
          next.set("ville", city);
        }
        if (price) {
          next.set("budget", price);
        }
        if (availability) {
          next.set("disponibilite", availability);
        }
        replaceUrl(next);
      }
    };

    applyInitialParams();
    applyFilters(false);

    filterForm.addEventListener("submit", function (event) {
      event.preventDefault();
      applyFilters(true);
    });

    [categorySelect, citySelect, priceSelect, availabilitySelect].forEach(function (select) {
      if (select) {
        select.addEventListener("change", function () {
          applyFilters(true);
        });
      }
    });

    var resetButton = filterForm.querySelector("[data-reset-filters]");

    if (resetButton) {
      resetButton.addEventListener("click", function () {
        filterForm.reset();
        applyFilters(true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Galerie de la fiche prestataire
     ------------------------------------------------------------------------ */

  var galleryMain = document.querySelector("[data-gallery-main]");

  if (galleryMain) {
    var thumbs = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-thumb]"));

    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var image = thumb.querySelector("img");

        if (!image) {
          return;
        }

        galleryMain.src = image.currentSrc || image.src;
        galleryMain.alt = image.alt;

        thumbs.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === thumb));
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Fenêtre de demande de réservation (démonstration)
     ------------------------------------------------------------------------ */

  var bookingDialog = document.querySelector("[data-booking-dialog]");

  if (bookingDialog) {
    var openBookingButtons = document.querySelectorAll("[data-open-booking]");
    var closeBookingButtons = bookingDialog.querySelectorAll("[data-dialog-close]");
    var bookingForm = bookingDialog.querySelector("[data-booking-form]");
    var bookingConfirmation = bookingDialog.querySelector("[data-booking-confirmation]");
    var bookingSummary = bookingDialog.querySelector("[data-booking-summary]");

    var resetBooking = function () {
      if (!bookingForm) {
        return;
      }
      bookingForm.hidden = false;
      if (bookingConfirmation) {
        bookingConfirmation.hidden = true;
      }
    };

    var openBooking = function () {
      if (!bookingForm) {
        return;
      }

      bookingForm.reset();
      resetBooking();

      var dateInput = bookingForm.elements.namedItem("date-mariage");
      if (dateInput) {
        dateInput.min = localToday;
      }

      if (typeof bookingDialog.showModal === "function") {
        bookingDialog.showModal();
      } else {
        bookingDialog.setAttribute("open", "");
      }

      var firstField = bookingForm.querySelector("select, input, textarea");
      if (firstField) {
        window.setTimeout(function () {
          firstField.focus();
        }, 30);
      }
    };

    var closeBooking = function () {
      if (typeof bookingDialog.close === "function") {
        bookingDialog.close();
      } else {
        bookingDialog.removeAttribute("open");
      }
      resetBooking();
    };

    openBookingButtons.forEach(function (button) {
      button.addEventListener("click", function (event) {
        event.preventDefault();
        openBooking();
      });
    });

    closeBookingButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        closeBooking();
      });
    });

    bookingDialog.addEventListener("click", function (event) {
      if (event.target === bookingDialog) {
        closeBooking();
      }
    });

    bookingDialog.addEventListener("close", function () {
      resetBooking();
    });

    if (bookingForm) {
      bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var dateInput = bookingForm.elements.namedItem("date-mariage");
        var serviceSelect = bookingForm.elements.namedItem("service");
        var dateValue = dateInput ? dateInput.value : "";
        var serviceValue = serviceSelect
          ? serviceSelect.options[serviceSelect.selectedIndex].text
          : "Service non précisé";
        var formattedDate = dateValue;

        if (dateValue) {
          var parsedDate = new Date(dateValue + "T12:00:00");
          if (!Number.isNaN(parsedDate.getTime())) {
            formattedDate = new Intl.DateTimeFormat("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric"
            }).format(parsedDate);
          }
        }

        if (bookingSummary) {
          bookingSummary.textContent =
            "Date souhaitée : " +
            formattedDate +
            ". Service : " +
            serviceValue +
            ". Votre message n’a pas été transmis.";
        }

        bookingForm.hidden = true;

        if (bookingConfirmation) {
          bookingConfirmation.hidden = false;
          bookingConfirmation.focus();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Formulaires de démonstration (contact, connexion, inscription)
     ------------------------------------------------------------------------ */

  var demoMessages = {
    contact:
      "Message de démonstration : aucun e-mail n’a été envoyé. Pour nous joindre directement, écrivez à contact@3aresli.tn.",
    connexion:
      "Connexion de démonstration : aucun compte n’a été vérifié et aucune session n’a été créée. La connexion sera reliée aux comptes dans une prochaine étape.",
    "inscription-client":
      "Inscription de démonstration : aucun compte client n’a été créé et aucune donnée n’a été enregistrée. Ce formulaire sera relié à la base de données dans une prochaine étape.",
    "inscription-prestataire":
      "Inscription de démonstration : aucun compte prestataire n’a été créé et aucune donnée n’a été enregistrée. Ce formulaire sera relié à la base de données dans une prochaine étape."
  };

  document.querySelectorAll("[data-demo-form]").forEach(function (form) {
    if (form.hasAttribute("data-booking-form")) {
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var feedback =
        form.querySelector("[data-form-feedback]") ||
        (form.parentElement && form.parentElement.querySelector("[data-form-feedback]"));
      var message = demoMessages[form.getAttribute("data-demo-form")];

      if (feedback) {
        feedback.textContent =
          message ||
          "Démonstration : ce formulaire n’envoie aucune donnée. Aucune information n’a été enregistrée.";
        feedback.hidden = false;
        feedback.focus();
      }

      form.reset();
    });
  });

  /* ------------------------------------------------------------------------
     Confirmation des mots de passe
     ------------------------------------------------------------------------ */

  document.querySelectorAll("[data-password-confirm]").forEach(function (input) {
    var targetId = input.getAttribute("data-password-confirm");
    var target = targetId ? document.getElementById(targetId) : null;

    if (!target) {
      return;
    }

    var validatePassword = function () {
      var mismatch = input.value !== "" && input.value !== target.value;
      input.setCustomValidity(
        mismatch ? "Les mots de passe ne correspondent pas." : ""
      );
    };

    input.addEventListener("input", validatePassword);
    target.addEventListener("input", validatePassword);
  });

  /* ------------------------------------------------------------------------
     Inscription : choix explicite du type de compte
     ------------------------------------------------------------------------ */

  var accountChoices = Array.prototype.slice.call(
    document.querySelectorAll("[data-account-choice]")
  );
  var accountPanels = Array.prototype.slice.call(
    document.querySelectorAll("[data-account-panel]")
  );

  if (accountChoices.length && accountPanels.length) {
    var accountStatus = document.querySelector("[data-account-status]");

    var selectAccountType = function (type, updateUrl) {
      var exists = accountPanels.some(function (panel) {
        return panel.getAttribute("data-account-panel") === type;
      });
      var selectedType = exists ? type : "client";

      accountChoices.forEach(function (button) {
        button.setAttribute(
          "aria-pressed",
          String(button.getAttribute("data-account-choice") === selectedType)
        );
      });

      accountPanels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-account-panel") !== selectedType;
      });

      if (accountStatus) {
        accountStatus.textContent =
          selectedType === "prestataire"
            ? "Parcours sélectionné : compte prestataire."
            : "Parcours sélectionné : compte client.";
      }

      if (updateUrl) {
        var next = new URLSearchParams();
        next.set("type", selectedType);
        replaceUrl(next);
      }
    };

    accountChoices.forEach(function (button) {
      button.addEventListener("click", function () {
        selectAccountType(button.getAttribute("data-account-choice"), true);
      });
    });

    var accountParams = new URLSearchParams(window.location.search);
    selectAccountType(
      accountParams.get("type") === "prestataire" ? "prestataire" : "client",
      false
    );
  }
})();
