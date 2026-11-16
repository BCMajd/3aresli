/* ==========================================================================
   3aresli — adaptateur de données Supabase (préparation)
   --------------------------------------------------------------------------
   Ces fonctions asynchrones décrivent la future couche distante. Elles ne
   sont PAS encore branchées sur les pages publiques : app.js utilise toujours
   store.js et localStorage. La bascule demandera d’adapter les rendus au
   asynchrone, puis de désactiver le mode local.

   Prérequis : exécuter supabase-setup.sql, supabase-bookings.sql puis
   supabase-admin.sql, et renseigner 3aresli-config.js.
   ========================================================================== */

window.ThreeAresliSupabaseData = (function () {
  "use strict";

  var CONFIG = window.THREE_ARESLI_CONFIG || {};
  var SB = window.ThreeAresliSupabase;

  function enabled() {
    return CONFIG.mode === "supabase" && SB && SB.isConfigured();
  }

  function requireEnabled() {
    if (!SB) {
      throw new Error("Le client Supabase n’est pas chargé.");
    }
    if (!enabled()) {
      throw new Error(
        "Le mode Supabase n’est pas activé. Consultez SUPABASE_VERCEL_GUIDE.md."
      );
    }
  }

  function one(rows) {
    return Array.isArray(rows) && rows.length ? rows[0] : null;
  }

  function cleanSearch(value) {
    return String(value || "")
      .trim()
      .replace(/[,()*%]/g, " ")
      .replace(/\s+/g, " ");
  }

  function firstError(promise) {
    return promise.catch(function (error) {
      if (error && error.message) {
        throw error;
      }
      throw new Error("La requête Supabase a échoué.");
    });
  }

  /* ------------------------------------------------------------------------
     Comptes
     ------------------------------------------------------------------------ */

  function signUpClient(input) {
    requireEnabled();
    return firstError(
      SB.signUp({
        email: input.email,
        password: input.password,
        firstName: input.prenom,
        lastName: input.nom,
        role: "client",
        phone: input.phone
      })
    );
  }

  function signUpProvider(input) {
    requireEnabled();
    return firstError(
      SB.signUp({
        email: input.email,
        password: input.password,
        firstName: input.prenom,
        lastName: input.nom,
        role: "prestataire",
        phone: input.phone,
        businessName: input.businessName,
        category: input.category,
        governorate: input.governorate,
        city: input.city,
        zone: input.zone
      })
    ).then(function (result) {
      if (result.needsEmailConfirmation) {
        return result;
      }
      return ensureProviderRow().then(function (provider) {
        return Object.assign({}, result, { provider: provider });
      });
    });
  }

  function signIn(email, password) {
    requireEnabled();
    return firstError(SB.signIn(email, password)).then(function () {
      return SB.getUser().then(function (user) {
        var role = (user && user.user_metadata && user.user_metadata.role) || "client";
        if (role !== "prestataire") {
          return { user: user, provider: null };
        }
        return ensureProviderRow().then(function (provider) {
          return { user: user, provider: provider };
        });
      });
    });
  }

  function signOut() {
    requireEnabled();
    return SB.signOut();
  }

  function myProfile() {
    requireEnabled();
    return firstError(SB.getUser()).then(function (user) {
      return firstError(
        SB.select("profiles", {
          select: "*",
          filters: { id: user.id },
          limit: 1
        })
      ).then(function (rows) {
        return one(rows);
      });
    });
  }

  function ensureProviderRow() {
    requireEnabled();
    return firstError(SB.getUser()).then(function (user) {
      var meta = (user && user.user_metadata) || {};
      if (meta.role !== "prestataire") {
        return null;
      }
      return firstError(
        SB.select("providers", {
          select: "*",
          filters: { user_id: user.id },
          limit: 1
        })
      ).then(function (rows) {
        var existing = one(rows);
        if (existing) {
          return existing;
        }
        return firstError(
          SB.insert(
            "providers",
            {
              user_id: user.id,
              business_name:
                meta.business_name ||
                [meta.first_name, meta.last_name].filter(Boolean).join(" ") ||
                "Prestataire à compléter",
              description: "",
              governorate: meta.governorate || "Tunis",
              city: meta.city || "Tunis",
              zone: meta.zone || "",
              phone: meta.phone || "",
              published: false
            },
            { select: "*" }
          )
        ).then(function (created) {
          return one(created);
        });
      });
    });
  }

  function myProvider() {
    requireEnabled();
    return firstError(SB.getUser()).then(function (user) {
      return firstError(
        SB.select("providers", {
          select: "*",
          filters: { user_id: user.id },
          limit: 1
        })
      ).then(function (rows) {
        return one(rows);
      });
    });
  }

  function updateMyProvider(values) {
    requireEnabled();
    return firstError(SB.getUser()).then(function (user) {
      return firstError(
        SB.update(
          "providers",
          { user_id: user.id },
          {
            business_name: values.businessName,
            description: values.description || "",
            governorate: values.governorate,
            city: values.city,
            zone: values.zone || "",
            phone: values.phone || "",
            published: Boolean(values.published)
          },
          { select: "*" }
        )
      ).then(function (rows) {
        return one(rows);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Catalogue public
     ------------------------------------------------------------------------ */

  function listPublishedServices(filters) {
    requireEnabled();
    var opts = filters || {};
    var query = {
      select:
        "id,provider_id,category_slug,title,description,governorate,city,zone,price,currency,pricing_unit,availability_note,image,status,created_at,updated_at,provider:providers!inner(id,business_name,governorate,city,zone,published)",
      filters: {
        status: "published",
        deleted_at: { op: "is", value: "null" },
        "providers.published": true
      },
      order: "created_at.desc",
      limit: opts.limit || 60
    };
    if (opts.category) {
      query.filters.category_slug = opts.category;
    }
    if (opts.governorate) {
      query.filters.governorate = opts.governorate;
    }
    if (opts.city) {
      query.filters.city = opts.city;
    }
    if (opts.minPrice !== undefined && opts.minPrice !== null) {
      query.filters.price = { op: "gte", value: opts.minPrice };
    }
    if (opts.maxPrice !== undefined && opts.maxPrice !== null) {
      query.filters.price = { op: "lte", value: opts.maxPrice };
    }
    var term = cleanSearch(opts.q);
    if (term) {
      query.raw = {
        or: "(title.ilike.*" + term + "*,description.ilike.*" + term + "*)"
      };
    }
    return firstError(SB.select("services", query));
  }

  function getPublishedProvider(providerId) {
    requireEnabled();
    return firstError(
      SB.select("providers", {
        select: "*",
        filters: { id: providerId, published: true },
        limit: 1
      })
    ).then(function (rows) {
      var provider = one(rows);
      if (!provider) {
        return null;
      }
      return firstError(
        SB.select("services", {
          select: "*",
          filters: {
            provider_id: providerId,
            status: "published",
            deleted_at: { op: "is", value: "null" }
          },
          order: "created_at.asc"
        })
      ).then(function (services) {
        return { provider: provider, services: services || [] };
      });
    });
  }

  /* ------------------------------------------------------------------------
     Services du prestataire
     ------------------------------------------------------------------------ */

  function listMyServices() {
    requireEnabled();
    return myProvider().then(function (provider) {
      if (!provider) {
        return [];
      }
      return firstError(
        SB.select("services", {
          select: "*",
          filters: { provider_id: provider.id },
          order: "created_at.desc"
        })
      );
    });
  }

  function getMyService(serviceId) {
    requireEnabled();
    return firstError(
      SB.select("services", {
        select: "*",
        filters: { id: serviceId },
        limit: 1
      })
    ).then(function (rows) {
      return one(rows);
    });
  }

  function servicePayload(input) {
    var price =
      input.price === "" || input.price === null || input.price === undefined
        ? null
        : Number(input.price);
    return {
      title: String(input.title || "").trim(),
      category_slug: input.category,
      image: input.image || "",
      description: String(input.description || "").trim(),
      governorate: input.governorate,
      city: String(input.city || "").trim(),
      zone: String(input.zone || "").trim(),
      price: Number.isFinite(price) ? price : null,
      currency: "TND",
      pricing_unit: input.pricingUnit || "forfait",
      availability_note: String(input.availabilityNote || "").trim(),
      status: input.status === "published" ? "published" : "draft"
    };
  }

  function createService(input) {
    requireEnabled();
    return myProvider().then(function (provider) {
      if (!provider) {
        throw new Error("Créez d’abord un profil prestataire.");
      }
      return firstError(
        SB.insert(
          "services",
          Object.assign({ provider_id: provider.id }, servicePayload(input)),
          { select: "*" }
        )
      ).then(function (rows) {
        return one(rows);
      });
    });
  }

  function updateService(serviceId, input) {
    requireEnabled();
    return firstError(
      SB.update("services", { id: serviceId }, servicePayload(input), {
        select: "*"
      })
    ).then(function (rows) {
      return one(rows);
    });
  }

  function setServiceStatus(serviceId, status) {
    requireEnabled();
    return firstError(
      SB.update(
        "services",
        { id: serviceId },
        { status: status === "published" ? "published" : "draft" },
        { select: "*" }
      )
    ).then(function (rows) {
      return one(rows);
    });
  }

  function softDeleteService(serviceId) {
    requireEnabled();
    return firstError(
      SB.update(
        "services",
        { id: serviceId },
        { deleted_at: new Date().toISOString(), status: "draft" },
        { select: "*" }
      )
    ).then(function (rows) {
      return one(rows);
    });
  }

  /* ------------------------------------------------------------------------
     Favoris
     ------------------------------------------------------------------------ */

  function listFavorites() {
    requireEnabled();
    return firstError(
      SB.select("favorites", {
        select:
          "provider_id,created_at,provider:providers!inner(id,business_name,governorate,city,published)",
        filters: { "providers.published": true },
        order: "created_at.desc"
      })
    );
  }

  function toggleFavorite(providerId) {
    requireEnabled();
    return SB.getUser().then(function (user) {
      return firstError(
        SB.select("favorites", {
          select: "provider_id",
          filters: { client_id: user.id, provider_id: providerId },
          limit: 1
        })
      ).then(function (rows) {
        if (one(rows)) {
          return firstError(
            SB.remove("favorites", {
              client_id: user.id,
              provider_id: providerId
            })
          ).then(function () {
            return { added: false };
          });
        }
        return firstError(
          SB.insert(
            "favorites",
            { client_id: user.id, provider_id: providerId },
            { select: "provider_id" }
          )
        ).then(function () {
          return { added: true };
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Demandes de réservation
     ------------------------------------------------------------------------ */

  function listMyBookings() {
    requireEnabled();
    return firstError(
      SB.select("bookings", {
        select: "*",
        order: "created_at.desc"
      })
    );
  }

  function requestBooking(input) {
    requireEnabled();
    return firstError(
      SB.rpc("request_booking", {
        p_service_id: input.serviceId,
        p_event_date: input.eventDate,
        p_event_governorate: input.eventGovernorate,
        p_event_city: input.eventCity,
        p_event_location: input.eventLocation || "",
        p_guests: input.guests ? Number(input.guests) : null,
        p_message: input.message || "",
        p_contact_name: input.contactName || "",
        p_contact_email: input.contactEmail || "",
        p_contact_phone: input.contactPhone || ""
      })
    );
  }

  function respondBooking(bookingId, decision, response) {
    requireEnabled();
    if (decision !== "accepted" && decision !== "rejected") {
      return Promise.reject(new Error("Décision invalide."));
    }
    return firstError(
      SB.rpc("respond_booking", {
        p_booking_id: bookingId,
        p_decision: decision,
        p_response: response || ""
      })
    );
  }

  function cancelBooking(bookingId) {
    requireEnabled();
    return firstError(
      SB.rpc("cancel_booking", { p_booking_id: bookingId })
    );
  }

  /* ------------------------------------------------------------------------
     Administration (le contrôle réel est fait par les RPC et la RLS)
     ------------------------------------------------------------------------ */

  function adminDashboard() {
    requireEnabled();
    return firstError(SB.rpc("admin_dashboard", {}));
  }

  function adminSetProviderPublished(providerId, published) {
    requireEnabled();
    return firstError(
      SB.rpc("admin_set_provider_published", {
        p_provider_id: providerId,
        p_published: Boolean(published)
      })
    );
  }

  function adminSetServiceStatus(serviceId, status) {
    requireEnabled();
    return firstError(
      SB.rpc("admin_set_service_status", {
        p_service_id: serviceId,
        p_status: status
      })
    );
  }

  return {
    enabled: enabled,
    signUpClient: signUpClient,
    signUpProvider: signUpProvider,
    signIn: signIn,
    signOut: signOut,
    myProfile: myProfile,
    myProvider: myProvider,
    ensureProviderRow: ensureProviderRow,
    updateMyProvider: updateMyProvider,
    listPublishedServices: listPublishedServices,
    getPublishedProvider: getPublishedProvider,
    listMyServices: listMyServices,
    getMyService: getMyService,
    createService: createService,
    updateService: updateService,
    setServiceStatus: setServiceStatus,
    softDeleteService: softDeleteService,
    listFavorites: listFavorites,
    toggleFavorite: toggleFavorite,
    listMyBookings: listMyBookings,
    requestBooking: requestBooking,
    respondBooking: respondBooking,
    cancelBooking: cancelBooking,
    adminDashboard: adminDashboard,
    adminSetProviderPublished: adminSetProviderPublished,
    adminSetServiceStatus: adminSetServiceStatus
  };
})();
