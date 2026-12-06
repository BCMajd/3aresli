/* ==========================================================================
   3aresli — magasin local de démonstration
   Ce module simule les comptes, services et demandes de réservation dans le
   navigateur. Il ne remplace PAS une authentification sécurisée : les données
   restent sur cet appareil et ne sont pas synchronisées.
   Les mots de passe ne sont jamais stockés en clair : une empreinte PBKDF2
   avec un sel aléatoire est calculée avec l’API Web Crypto.
   ========================================================================== */

window.ThreeAresliStore = (function () {
  "use strict";

  var Data = window.ThreeAresliData;

  var KEYS = {
    users: "3aresli_demo_users",
    providers: "3aresli_demo_providers",
    services: "3aresli_demo_services",
    bookings: "3aresli_demo_bookings",
    favorites: "3aresli_demo_favorites",
    session: "3aresli_demo_session",
    seed: "3aresli_demo_seed_version",
    flash: "3aresli_demo_flash"
  };

  var PASSWORD_ITERATIONS = 100000;
  var PASSWORD_ALGO = "PBKDF2-SHA256-100000";
  var storageAvailable = true;
  var ready;

  try {
    var probeKey = "3aresli_demo_probe";
    window.localStorage.setItem(probeKey, "1");
    window.localStorage.removeItem(probeKey);
  } catch (error) {
    storageAvailable = false;
  }

  function read(key, fallback) {
    if (!storageAvailable) {
      return fallback;
    }
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      var parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    if (!storageAvailable) {
      return false;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function readArray(key) {
    var value = read(key, []);
    return Array.isArray(value) ? value : [];
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function uid(prefix) {
    var random;
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      random = window.crypto.randomUUID();
    } else {
      random =
        Date.now().toString(36) +
        "-" +
        Math.random().toString(36).slice(2, 10);
    }
    return (prefix || "id") + "_" + random;
  }

  function randomHex(bytes) {
    if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
      throw new Error("Web Crypto est requis pour cette application.");
    }
    var buffer = new Uint8Array(bytes);
    window.crypto.getRandomValues(buffer);
    return Array.prototype.map
      .call(buffer, function (value) {
        return value.toString(16).padStart(2, "0");
      })
      .join("");
  }

  function hexToBytes(hex) {
    var bytes = new Uint8Array(hex.length / 2);
    for (var index = 0; index < bytes.length; index += 1) {
      bytes[index] = parseInt(hex.substr(index * 2, 2), 16);
    }
    return bytes;
  }

  function bytesToHex(buffer) {
    return Array.prototype.map
      .call(new Uint8Array(buffer), function (value) {
        return value.toString(16).padStart(2, "0");
      })
      .join("");
  }

  function hashPassword(password, saltHex) {
    if (!window.crypto || !window.crypto.subtle) {
      return Promise.reject(
        new Error(
          "Le chiffrement du navigateur est indisponible. Ouvrez le site avec un navigateur récent ou via un serveur local."
        )
      );
    }
    var encoder = new TextEncoder();
    return window.crypto.subtle
      .importKey("raw", encoder.encode(password), "PBKDF2", false, [
        "deriveBits"
      ])
      .then(function (keyMaterial) {
        return window.crypto.subtle.deriveBits(
          {
            name: "PBKDF2",
            salt: hexToBytes(saltHex),
            iterations: PASSWORD_ITERATIONS,
            hash: "SHA-256"
          },
          keyMaterial,
          256
        );
      })
      .then(function (bits) {
        return bytesToHex(bits);
      });
  }

  function normalizeEmail(value) {
    return String(value || "").trim().toLowerCase();
  }

  function cleanText(value, maxLength) {
    var text = String(value === null || value === undefined ? "" : value).trim();
    if (maxLength && text.length > maxLength) {
      text = text.slice(0, maxLength);
    }
    return text;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizeEmail(value));
  }

  function demoConditionsAccepted(value) {
    return value === true || value === "true" || value === "on" || value === "1";
  }

  function isValidDateString(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) {
      return false;
    }
    var date = new Date(value + "T12:00:00");
    return !Number.isNaN(date.getTime());
  }

  function todayString() {
    var today = new Date();
    return new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  }

  /* ------------------------------------------------------------------------
     Données initiales
     ------------------------------------------------------------------------ */

  function buildDemoUser(base) {
    var salt = randomHex(16);
    return hashPassword(Data.DEMO_PASSWORD, salt).then(function (hash) {
      return Object.assign({}, base, {
        passwordSalt: salt,
        passwordHash: hash,
        passwordAlgo: PASSWORD_ALGO
      });
    });
  }

  function mergeById(existing, incoming) {
    var byId = {};
    existing.forEach(function (item) {
      if (item && item.id) {
        byId[item.id] = item;
      }
    });
    incoming.forEach(function (item) {
      if (item && item.id && !byId[item.id]) {
        existing.push(JSON.parse(JSON.stringify(item)));
      }
    });
    return existing;
  }

  function seed() {
    if (!storageAvailable) {
      return Promise.resolve();
    }

    var users = readArray(KEYS.users);
    var needsUsers = users.length === 0;
    var missing = Data.DEMO_USERS.filter(function (demoUser) {
      return !users.some(function (user) {
        return (
          user &&
          (user.id === demoUser.id ||
            normalizeEmail(user.email) === normalizeEmail(demoUser.email))
        );
      });
    }).map(buildDemoUser);

    return Promise.all(missing).then(function (createdUsers) {
      if (needsUsers) {
        users = createdUsers;
      } else if (createdUsers.length) {
        users = users.concat(createdUsers);
      }
      write(KEYS.users, users);

      var providers = readArray(KEYS.providers);
      var services = readArray(KEYS.services);

      /* Lors d’une mise à jour des données initiales, les anciennes fiches
         sont remplacées. Les comptes et les demandes créés par
         l’utilisateur restent intacts. */
      if (read(KEYS.seed, "") !== Data.DEMO_SEED_VERSION) {
        var demoById = {};
        Data.DEMO_USERS.forEach(function (demoUser) {
          demoById[demoUser.id] = demoUser;
        });
        users = users.map(function (user) {
          var source = user && demoById[user.id];
          if (source && user.demo) {
            return Object.assign({}, user, {
              prenom: source.prenom,
              nom: source.nom
            });
          }
          return user;
        });
        write(KEYS.users, users);
        providers = providers.filter(function (provider) {
          return provider && !provider.demo;
        });
        services = services.filter(function (service) {
          return (
            service &&
            !service.demo &&
            providers.some(function (provider) {
              return provider.id === service.providerId;
            })
          );
        });
      }

      write(KEYS.providers, mergeById(providers, Data.DEMO_PROVIDERS));
      write(KEYS.services, mergeById(services, Data.DEMO_SERVICES));

      if (!Array.isArray(read(KEYS.bookings, []))) {
        write(KEYS.bookings, []);
      }
      if (!Array.isArray(read(KEYS.favorites, []))) {
        write(KEYS.favorites, []);
      }
      write(KEYS.seed, Data.DEMO_SEED_VERSION);
    });
  }

  function resetDemo() {
    if (!storageAvailable) {
      return Promise.resolve(false);
    }
    Object.keys(KEYS).forEach(function (keyName) {
      try {
        window.localStorage.removeItem(KEYS[keyName]);
      } catch (error) {
        /* La clé est déjà absente ou le stockage est indisponible. */
      }
    });
    try {
      window.sessionStorage.removeItem(KEYS.flash);
    } catch (error) {
      /* Le stockage de session est facultatif. */
    }
    ready = seed();
    return ready.then(function () {
      return true;
    });
  }

  ready = seed();

  /* ------------------------------------------------------------------------
     Comptes et session
     ------------------------------------------------------------------------ */

  function getUsers() {
    return readArray(KEYS.users);
  }

  function getUserById(id) {
    return (
      getUsers().filter(function (user) {
        return user.id === id;
      })[0] || null
    );
  }

  function getUserByEmail(email) {
    var normalized = normalizeEmail(email);
    return (
      getUsers().filter(function (user) {
        return normalizeEmail(user.email) === normalized;
      })[0] || null
    );
  }

  function publicUser(user) {
    if (!user) {
      return null;
    }
    var copy = Object.assign({}, user);
    delete copy.passwordHash;
    delete copy.passwordSalt;
    delete copy.passwordAlgo;
    return copy;
  }

  function getSession() {
    var session = read(KEYS.session, null);
    if (!session || !session.userId || !getUserById(session.userId)) {
      return null;
    }
    return session;
  }

  function getSessionUser() {
    var session = getSession();
    return session ? getUserById(session.userId) : null;
  }

  function login(email, password) {
    var user = getUserByEmail(email);
    if (!user) {
      return Promise.resolve({
        ok: false,
        error:
          "Aucun compte ne correspond à cette adresse e-mail."
      });
    }
    if (!password) {
      return Promise.resolve({ ok: false, error: "Saisissez votre mot de passe." });
    }
    return hashPassword(password, user.passwordSalt).then(function (hash) {
      if (hash !== user.passwordHash) {
        return {
          ok: false,
          error:
            "Mot de passe incorrect. Vérifiez votre saisie."
        };
      }
      write(KEYS.session, { userId: user.id, issuedAt: nowIso() });
      return { ok: true, user: publicUser(user) };
    });
  }

  function logout() {
    if (!storageAvailable) {
      return;
    }
    try {
      window.localStorage.removeItem(KEYS.session);
    } catch (error) {
      /* La session est déjà absente. */
    }
  }

  function signupClient(input) {
    var prenom = cleanText(input.prenom, 60);
    var nom = cleanText(input.nom, 60);
    var email = normalizeEmail(input.email);

    if (!demoConditionsAccepted(input.conditions)) {
      return Promise.resolve({
        ok: false,
        error:
          "Vous devez accepter les conditions avant de créer un compte."
      });
    }
    if (!prenom || !nom) {
      return Promise.resolve({ ok: false, error: "Le prénom et le nom sont requis." });
    }
    if (!isValidEmail(email)) {
      return Promise.resolve({ ok: false, error: "L’adresse e-mail n’est pas valide." });
    }
    if (getUserByEmail(email)) {
      return Promise.resolve({
        ok: false,
        error: "Un compte utilise déjà cette adresse e-mail."
      });
    }
    if (String(input.password || "").length < 8) {
      return Promise.resolve({
        ok: false,
        error: "Le mot de passe doit contenir au moins 8 caractères."
      });
    }
    if (input.password !== input.confirmation) {
      return Promise.resolve({
        ok: false,
        error: "Les deux mots de passe ne correspondent pas."
      });
    }

    var salt = randomHex(16);
    return hashPassword(input.password, salt).then(function (hash) {
      var user = {
        id: uid("usr"),
        role: "client",
        prenom: prenom,
        nom: nom,
        email: email,
        phone: "",
        weddingDate: "",
        city: "",
        passwordSalt: salt,
        passwordHash: hash,
        passwordAlgo: PASSWORD_ALGO,
        demoConditionsAcceptedAt: nowIso(),
        createdAt: nowIso(),
        demo: false
      };
      var users = getUsers();
      users.push(user);
      if (!write(KEYS.users, users)) {
        return { ok: false, error: "Impossible d’enregistrer le compte dans ce navigateur." };
      }
      write(KEYS.session, { userId: user.id, issuedAt: nowIso() });
      return { ok: true, user: publicUser(user) };
    });
  }

  function signupProvider(input) {
    var prenom = cleanText(input.prenom, 60);
    var nom = cleanText(input.nom, 60);
    var email = normalizeEmail(input.email);
    var businessName = cleanText(input.businessName, 120);
    var category = cleanText(input.category, 80);
    var governorate = cleanText(input.governorate, 80);
    var city = cleanText(input.city, 80);

    if (!demoConditionsAccepted(input.conditions)) {
      return Promise.resolve({
        ok: false,
        error:
          "Vous devez accepter les conditions avant de créer un compte."
      });
    }
    if (!prenom || !nom) {
      return Promise.resolve({ ok: false, error: "Le nom du responsable est requis." });
    }
    if (!businessName) {
      return Promise.resolve({ ok: false, error: "Le nom professionnel est requis." });
    }
    if (!isValidEmail(email)) {
      return Promise.resolve({ ok: false, error: "L’adresse e-mail n’est pas valide." });
    }
    if (getUserByEmail(email)) {
      return Promise.resolve({
        ok: false,
        error: "Un compte utilise déjà cette adresse e-mail."
      });
    }
    if (!Data.CATEGORY_BY_SLUG[category]) {
      return Promise.resolve({ ok: false, error: "Choisissez une catégorie principale." });
    }
    if (Data.GOVERNORATES.indexOf(governorate) === -1) {
      return Promise.resolve({ ok: false, error: "Choisissez un gouvernorat en Tunisie." });
    }
    if (!city) {
      return Promise.resolve({ ok: false, error: "Indiquez une ville." });
    }
    if (String(input.password || "").length < 8) {
      return Promise.resolve({
        ok: false,
        error: "Le mot de passe doit contenir au moins 8 caractères."
      });
    }
    if (input.password !== input.confirmation) {
      return Promise.resolve({
        ok: false,
        error: "Les deux mots de passe ne correspondent pas."
      });
    }

    var salt = randomHex(16);
    return hashPassword(input.password, salt).then(function (hash) {
      var userId = uid("usr");
      var providerId = uid("prov");
      var user = {
        id: userId,
        role: "prestataire",
        prenom: prenom,
        nom: nom,
        email: email,
        phone: cleanText(input.phone, 30),
        passwordSalt: salt,
        passwordHash: hash,
        passwordAlgo: PASSWORD_ALGO,
        demoConditionsAcceptedAt: nowIso(),
        createdAt: nowIso(),
        demo: false
      };
      var provider = {
        id: providerId,
        userId: userId,
        businessName: businessName,
        description: cleanText(input.description, 1200),
        governorate: governorate,
        city: city,
        zone: cleanText(input.zone, 160) || governorate + " et environs",
        phone: cleanText(input.phone, 30),
        category: category,
        published: true,
        demo: false,
        createdAt: nowIso(),
        updatedAt: nowIso()
      };

      var users = getUsers();
      users.push(user);
      if (!write(KEYS.users, users)) {
        return { ok: false, error: "Impossible d’enregistrer le compte dans ce navigateur." };
      }
      var providers = readArray(KEYS.providers);
      providers.push(provider);
      write(KEYS.providers, providers);
      write(KEYS.session, { userId: user.id, issuedAt: nowIso() });
      return {
        ok: true,
        user: publicUser(user),
        provider: provider
      };
    });
  }

  function updateClientProfile(userId, patch) {
    var users = getUsers();
    var index = users.findIndex(function (user) {
      return user.id === userId;
    });
    if (index === -1) {
      return { ok: false, error: "Compte introuvable." };
    }
    var user = users[index];
    if (user.role !== "client") {
      return { ok: false, error: "Ce compte n’est pas un compte client." };
    }
    var weddingDate = cleanText(patch.weddingDate, 10);
    if (weddingDate && (!isValidDateString(weddingDate) || weddingDate < todayString())) {
      return { ok: false, error: "La date du mariage doit être une date à venir." };
    }
    users[index] = Object.assign({}, user, {
      prenom: cleanText(patch.prenom, 60) || user.prenom,
      nom: cleanText(patch.nom, 60) || user.nom,
      phone: cleanText(patch.phone, 30),
      weddingDate: weddingDate,
      city: cleanText(patch.city, 80),
      updatedAt: nowIso()
    });
    write(KEYS.users, users);
    return { ok: true, user: publicUser(users[index]) };
  }

  function getProviders() {
    return readArray(KEYS.providers);
  }

  function getProviderById(id) {
    return (
      getProviders().filter(function (provider) {
        return provider.id === id;
      })[0] || null
    );
  }

  function getProviderByUserId(userId) {
    return (
      getProviders().filter(function (provider) {
        return provider.userId === userId;
      })[0] || null
    );
  }

  function updateProvider(userId, patch) {
    var providers = getProviders();
    var index = providers.findIndex(function (provider) {
      return provider.userId === userId;
    });
    if (index === -1) {
      return { ok: false, error: "Profil prestataire introuvable." };
    }
    var provider = providers[index];
    var governorate = cleanText(patch.governorate, 80);
    if (Data.GOVERNORATES.indexOf(governorate) === -1) {
      return { ok: false, error: "Choisissez un gouvernorat en Tunisie." };
    }
    var businessName = cleanText(patch.businessName, 120);
    if (!businessName) {
      return { ok: false, error: "Le nom professionnel est requis." };
    }
    providers[index] = Object.assign({}, provider, {
      businessName: businessName,
      description: cleanText(patch.description, 2000),
      governorate: governorate,
      city: cleanText(patch.city, 80) || provider.city,
      zone: cleanText(patch.zone, 160),
      phone: cleanText(patch.phone, 30),
      published: Boolean(patch.published),
      updatedAt: nowIso()
    });
    write(KEYS.providers, providers);
    return { ok: true, provider: providers[index] };
  }

  /* ------------------------------------------------------------------------
     Services
     ------------------------------------------------------------------------ */

  function getServices() {
    return readArray(KEYS.services);
  }

  function getServiceById(id) {
    return (
      getServices().filter(function (service) {
        return service.id === id;
      })[0] || null
    );
  }

  function serviceProvider(service) {
    return service ? getProviderById(service.providerId) : null;
  }

  function publicServices() {
    return getServices().filter(function (service) {
      if (!service || service.deletedAt || service.status !== "published") {
        return false;
      }
      var provider = getProviderById(service.providerId);
      return Boolean(provider && provider.published);
    });
  }

  function providerServices(providerId) {
    return getServices().filter(function (service) {
      return service.providerId === providerId && !service.deletedAt;
    });
  }

  function normalizeServiceInput(input) {
    var title = cleanText(input.title, 120);
    var category = cleanText(input.category, 80);
    var description = cleanText(input.description, 3000);
    var governorate = cleanText(input.governorate, 80);
    var city = cleanText(input.city, 80);
    var price = cleanText(input.price, 20);

    if (!title) {
      return { ok: false, error: "Le titre du service est requis." };
    }
    if (!Data.CATEGORY_BY_SLUG[category]) {
      return { ok: false, error: "Choisissez une catégorie valide." };
    }
    if (!description) {
      return { ok: false, error: "Ajoutez une description pour votre service." };
    }
    if (Data.GOVERNORATES.indexOf(governorate) === -1) {
      return { ok: false, error: "Choisissez un gouvernorat en Tunisie." };
    }
    if (!city) {
      return { ok: false, error: "Indiquez une ville." };
    }

    var numericPrice = null;
    if (price !== "") {
      numericPrice = Number(price);
      if (!Number.isFinite(numericPrice) || numericPrice < 0) {
        return { ok: false, error: "Le tarif doit être un nombre positif ou rester vide." };
      }
    }

    var unit = cleanText(input.pricingUnit, 20) || "forfait";
    if (
      !Data.PRICING_UNITS.some(function (item) {
        return item.value === unit;
      })
    ) {
      return { ok: false, error: "Choisissez un mode de tarification valide." };
    }

    var status = input.status === "published" ? "published" : "draft";
    var image = cleanText(input.image, 160) || Data.CATEGORY_BY_SLUG[category].image;

    return {
      ok: true,
      value: {
        title: title,
        category: category,
        description: description,
        governorate: governorate,
        city: city,
        zone: cleanText(input.zone, 160),
        price: numericPrice,
        currency: "TND",
        pricingUnit: unit,
        availabilityNote: cleanText(input.availabilityNote, 300),
        image: image,
        status: status
      }
    };
  }

  function createService(userId, input) {
    var provider = getProviderByUserId(userId);
    if (!provider) {
      return { ok: false, error: "Seul un compte prestataire peut publier un service." };
    }
    var normalized = normalizeServiceInput(input);
    if (!normalized.ok) {
      return normalized;
    }
    var services = getServices();
    var service = Object.assign({}, normalized.value, {
      id: uid("svc"),
      providerId: provider.id,
      demo: false,
      createdAt: nowIso(),
      updatedAt: nowIso()
    });
    services.push(service);
    if (!write(KEYS.services, services)) {
      return { ok: false, error: "Impossible d’enregistrer ce service dans le navigateur." };
    }
    return { ok: true, service: service };
  }

  function updateService(userId, serviceId, input) {
    var provider = getProviderByUserId(userId);
    var services = getServices();
    var index = services.findIndex(function (service) {
      return service.id === serviceId && !service.deletedAt;
    });
    if (!provider || index === -1) {
      return { ok: false, error: "Service introuvable pour ce compte prestataire." };
    }
    if (services[index].providerId !== provider.id) {
      return { ok: false, error: "Vous ne pouvez modifier que vos propres services." };
    }
    var normalized = normalizeServiceInput(input);
    if (!normalized.ok) {
      return normalized;
    }
    services[index] = Object.assign({}, services[index], normalized.value, {
      updatedAt: nowIso()
    });
    write(KEYS.services, services);
    return { ok: true, service: services[index] };
  }

  function setServiceStatus(userId, serviceId, status) {
    if (["draft", "published", "disabled"].indexOf(status) === -1) {
      return { ok: false, error: "Statut de service invalide." };
    }
    var provider = getProviderByUserId(userId);
    var services = getServices();
    var index = services.findIndex(function (service) {
      return service.id === serviceId && !service.deletedAt;
    });
    if (!provider || index === -1) {
      return { ok: false, error: "Service introuvable." };
    }
    if (services[index].providerId !== provider.id) {
      return { ok: false, error: "Vous ne pouvez modifier que vos propres services." };
    }
    services[index].status = status;
    services[index].updatedAt = nowIso();
    write(KEYS.services, services);
    return { ok: true, service: services[index] };
  }

  function deleteService(userId, serviceId) {
    var provider = getProviderByUserId(userId);
    var services = getServices();
    var index = services.findIndex(function (service) {
      return service.id === serviceId && !service.deletedAt;
    });
    if (!provider || index === -1) {
      return { ok: false, error: "Service introuvable." };
    }
    if (services[index].providerId !== provider.id) {
      return { ok: false, error: "Vous ne pouvez supprimer que vos propres services." };
    }
    services[index].status = "disabled";
    services[index].deletedAt = nowIso();
    services[index].updatedAt = nowIso();
    write(KEYS.services, services);
    return { ok: true };
  }

  /* ------------------------------------------------------------------------
     Demandes de réservation
     ------------------------------------------------------------------------ */

  function getBookings() {
    return readArray(KEYS.bookings);
  }

  function getBookingById(id) {
    return (
      getBookings().filter(function (booking) {
        return booking.id === id;
      })[0] || null
    );
  }

  function bookingsForClient(clientId) {
    return getBookings()
      .filter(function (booking) {
        return booking.clientId === clientId;
      })
      .sort(function (a, b) {
        return String(b.createdAt).localeCompare(String(a.createdAt));
      });
  }

  function bookingsForProvider(providerId) {
    return getBookings()
      .filter(function (booking) {
        return booking.providerId === providerId;
      })
      .sort(function (a, b) {
        return String(b.createdAt).localeCompare(String(a.createdAt));
      });
  }

  function nextReference(bookings) {
    var year = new Date().getFullYear();
    var number = bookings.length + 1;
    var reference;
    do {
      reference = "3A-" + year + "-" + String(number).padStart(4, "0");
      number += 1;
    } while (
      bookings.some(function (booking) {
        return booking.reference === reference;
      })
    );
    return reference;
  }

  function createBooking(userId, input) {
    var user = getUserById(userId);
    if (!user || user.role !== "client") {
      return { ok: false, error: "Seul un compte client peut envoyer une demande." };
    }
    var service = getServiceById(input.serviceId);
    if (!service || service.deletedAt || service.status !== "published") {
      return { ok: false, error: "Ce service n’est plus disponible publiquement." };
    }
    var provider = getProviderById(service.providerId);
    if (!provider || !provider.published) {
      return { ok: false, error: "Ce profil prestataire n’est pas publié." };
    }
    var eventDate = cleanText(input.eventDate, 10);
    if (!isValidDateString(eventDate) || eventDate <= todayString()) {
      return { ok: false, error: "Choisissez une date d’événement à venir." };
    }
    var governorate = cleanText(input.eventGovernorate, 80);
    if (Data.GOVERNORATES.indexOf(governorate) === -1) {
      return { ok: false, error: "Choisissez le gouvernorat de l’événement." };
    }
    var city = cleanText(input.eventCity, 80);
    if (!city) {
      return { ok: false, error: "Indiquez la ville de l’événement." };
    }
    var guestsRaw = cleanText(input.guests, 10);
    var guests = null;
    if (guestsRaw) {
      guests = Number(guestsRaw);
      if (!Number.isInteger(guests) || guests < 1 || guests > 5000) {
        return { ok: false, error: "Le nombre d’invités doit être un entier entre 1 et 5000." };
      }
    }

    var bookings = getBookings();
    var duplicate = bookings.some(function (booking) {
      return (
        booking.clientId === user.id &&
        booking.serviceId === service.id &&
        booking.eventDate === eventDate &&
        booking.status === "pending"
      );
    });
    if (duplicate) {
      return {
        ok: false,
        error:
          "Une demande en attente existe déjà pour ce service à cette date. Consultez « Mes réservations »."
      };
    }

    var booking = {
      id: uid("bkg"),
      reference: nextReference(bookings),
      clientId: user.id,
      clientName: user.prenom + " " + user.nom,
      clientEmail: user.email,
      providerId: provider.id,
      providerName: provider.businessName,
      serviceId: service.id,
      serviceTitle: service.title,
      serviceCategory: service.category,
      eventDate: eventDate,
      eventGovernorate: governorate,
      eventCity: city,
      eventLocation: cleanText(input.eventLocation, 200),
      guests: guests,
      message: cleanText(input.message, 1200),
      contactName: cleanText(input.contactName, 120) || user.prenom + " " + user.nom,
      contactEmail: normalizeEmail(input.contactEmail) || user.email,
      contactPhone: cleanText(input.contactPhone, 30),
      priceSnapshot: service.price,
      currency: "TND",
      pricingUnit: service.pricingUnit,
      status: "pending",
      providerResponse: "",
      createdAt: nowIso(),
      updatedAt: nowIso(),
      decidedAt: "",
      demo: true
    };

    if (!isValidEmail(booking.contactEmail)) {
      return { ok: false, error: "L’adresse e-mail de contact n’est pas valide." };
    }

    bookings.push(booking);
    if (!write(KEYS.bookings, bookings)) {
      return { ok: false, error: "Impossible d’enregistrer la demande dans le navigateur." };
    }
    return { ok: true, booking: booking };
  }

  function hasAcceptedConflict(booking, bookings) {
    return bookings.some(function (other) {
      return (
        other.id !== booking.id &&
        other.providerId === booking.providerId &&
        other.serviceId === booking.serviceId &&
        other.eventDate === booking.eventDate &&
        other.status === "accepted"
      );
    });
  }

  function respondBooking(userId, bookingId, decision, response) {
    if (decision !== "accepted" && decision !== "rejected") {
      return { ok: false, error: "Décision invalide." };
    }
    var provider = getProviderByUserId(userId);
    if (!provider) {
      return { ok: false, error: "Seul un compte prestataire peut traiter une demande." };
    }
    var bookings = getBookings();
    var index = bookings.findIndex(function (booking) {
      return booking.id === bookingId;
    });
    if (index === -1) {
      return { ok: false, error: "Demande introuvable." };
    }
    var booking = bookings[index];
    if (booking.providerId !== provider.id) {
      return { ok: false, error: "Cette demande ne vous est pas adressée." };
    }
    if (booking.status !== "pending") {
      return {
        ok: false,
        error: "Seule une demande « En attente » peut être acceptée ou refusée."
      };
    }
    if (decision === "accepted" && hasAcceptedConflict(booking, bookings)) {
      return {
        ok: false,
        error:
          "Une autre demande est déjà acceptée pour ce service à cette date. Refusez ou annulez d’abord ce conflit avant d’accepter."
      };
    }
    bookings[index] = Object.assign({}, booking, {
      status: decision,
      providerResponse: cleanText(response, 1200),
      updatedAt: nowIso(),
      decidedAt: nowIso()
    });
    write(KEYS.bookings, bookings);
    return { ok: true, booking: bookings[index] };
  }

  function cancelBooking(userId, bookingId) {
    var user = getUserById(userId);
    if (!user || user.role !== "client") {
      return { ok: false, error: "Seul le client propriétaire peut annuler sa demande." };
    }
    var bookings = getBookings();
    var index = bookings.findIndex(function (booking) {
      return booking.id === bookingId;
    });
    if (index === -1) {
      return { ok: false, error: "Demande introuvable." };
    }
    var booking = bookings[index];
    if (booking.clientId !== user.id) {
      return { ok: false, error: "Cette demande ne vous appartient pas." };
    }
    if (booking.status !== "pending") {
      return {
        ok: false,
        error: "Seule une demande encore en attente peut être annulée."
      };
    }
    bookings[index] = Object.assign({}, booking, {
      status: "cancelled",
      updatedAt: nowIso(),
      decidedAt: nowIso()
    });
    write(KEYS.bookings, bookings);
    return { ok: true, booking: bookings[index] };
  }

  /* ------------------------------------------------------------------------
     Favoris (clients uniquement)
     ------------------------------------------------------------------------ */

  function getFavorites() {
    return readArray(KEYS.favorites);
  }

  function isFavorite(clientId, providerId) {
    return getFavorites().some(function (favorite) {
      return favorite.clientId === clientId && favorite.providerId === providerId;
    });
  }

  function toggleFavorite(clientId, providerId) {
    var user = getUserById(clientId);
    if (!user || user.role !== "client") {
      return { ok: false, error: "Seul un compte client peut enregistrer des favoris." };
    }
    if (!getProviderById(providerId)) {
      return { ok: false, error: "Profil prestataire introuvable." };
    }
    var favorites = getFavorites();
    var index = favorites.findIndex(function (favorite) {
      return favorite.clientId === clientId && favorite.providerId === providerId;
    });
    var added;
    if (index === -1) {
      favorites.push({
        clientId: clientId,
        providerId: providerId,
        createdAt: nowIso()
      });
      added = true;
    } else {
      favorites.splice(index, 1);
      added = false;
    }
    write(KEYS.favorites, favorites);
    return { ok: true, added: added };
  }

  function clientFavorites(clientId) {
    return getFavorites().filter(function (favorite) {
      return favorite.clientId === clientId;
    });
  }

  /* ------------------------------------------------------------------------
     Messages temporaires et réinitialisation
     ------------------------------------------------------------------------ */

  function flash(message, type) {
    try {
      window.sessionStorage.setItem(
        KEYS.flash,
        JSON.stringify({ message: message, type: type || "info" })
      );
    } catch (error) {
      /* Le message est facultatif. */
    }
  }

  function consumeFlash() {
    try {
      var raw = window.sessionStorage.getItem(KEYS.flash);
      if (!raw) {
        return null;
      }
      window.sessionStorage.removeItem(KEYS.flash);
      return JSON.parse(raw);
    } catch (error) {
      return null;
    }
  }

  /* ------------------------------------------------------------------------
     Formatage partagé
     ------------------------------------------------------------------------ */

  function formatPrice(service) {
    if (!service || service.price === null || service.price === undefined || service.price === "") {
      return "Tarif non communiqué";
    }
    var value = new Intl.NumberFormat("fr-TN", { maximumFractionDigits: 0 }).format(
      Number(service.price)
    );
    var unit = service.pricingUnit;
    var suffix = "";
    if (unit === "personne") {
      suffix = " / personne";
    } else if (unit === "heure") {
      suffix = " / heure";
    } else if (unit === "journee") {
      suffix = " / journée";
    }
    return value + " DT" + suffix;
  }

  function formatDate(value) {
    if (!value) {
      return "Date non renseignée";
    }
    var date = /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? new Date(value + "T12:00:00")
      : new Date(value);
    if (Number.isNaN(date.getTime())) {
      return "Date non renseignée";
    }
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  function formatDateTime(value) {
    if (!value) {
      return "Date non renseignée";
    }
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return "Date non renseignée";
    }
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  }

  function statusLabel(status) {
    var labels = {
      pending: "En attente",
      accepted: "Acceptée",
      rejected: "Refusée",
      cancelled: "Annulée"
    };
    return labels[status] || "Statut inconnu";
  }

  function statusClass(status) {
    var classes = {
      pending: "status--waiting",
      accepted: "status--accepted",
      rejected: "status--refused",
      cancelled: "status--cancelled"
    };
    return classes[status] || "";
  }

  function serviceStatusLabel(status) {
    var labels = {
      published: "Publié",
      draft: "Brouillon",
      disabled: "Désactivé"
    };
    return labels[status] || "Statut inconnu";
  }

  function pricingUnitLabel(unit) {
    var found = Data.PRICING_UNITS.filter(function (item) {
      return item.value === unit;
    })[0];
    return found ? found.label : "Tarif";
  }

  function categoryName(slug) {
    var category = Data.CATEGORY_BY_SLUG[slug];
    return category ? category.name : "Catégorie non renseignée";
  }

  return {
    KEYS: KEYS,
    ready: ready,
    storageAvailable: storageAvailable,
    resetDemo: resetDemo,

    login: login,
    logout: logout,
    signupClient: signupClient,
    signupProvider: signupProvider,
    getSession: getSession,
    getSessionUser: getSessionUser,
    getUserById: getUserById,
    getUserByEmail: getUserByEmail,
    updateClientProfile: updateClientProfile,

    getProviders: getProviders,
    getProviderById: getProviderById,
    getProviderByUserId: getProviderByUserId,
    updateProvider: updateProvider,

    getServices: getServices,
    getServiceById: getServiceById,
    publicServices: publicServices,
    providerServices: providerServices,
    createService: createService,
    updateService: updateService,
    setServiceStatus: setServiceStatus,
    deleteService: deleteService,

    getBookings: getBookings,
    getBookingById: getBookingById,
    bookingsForClient: bookingsForClient,
    bookingsForProvider: bookingsForProvider,
    createBooking: createBooking,
    respondBooking: respondBooking,
    cancelBooking: cancelBooking,

    getFavorites: getFavorites,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    clientFavorites: clientFavorites,

    flash: flash,
    consumeFlash: consumeFlash,

    formatPrice: formatPrice,
    formatDate: formatDate,
    formatDateTime: formatDateTime,
    statusLabel: statusLabel,
    statusClass: statusClass,
    serviceStatusLabel: serviceStatusLabel,
    pricingUnitLabel: pricingUnitLabel,
    categoryName: categoryName,
    todayString: todayString,
    normalizeEmail: normalizeEmail,
    isValidEmail: isValidEmail
  };
})();
