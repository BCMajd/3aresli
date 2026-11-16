/* ==========================================================================
   3aresli — client Supabase minimaliste, sans dépendance externe
   --------------------------------------------------------------------------
   Ce module parle directement aux API Supabase :
   - Auth (GoTrue) pour l’inscription, la connexion et la session ;
   - PostgREST pour les lectures/écritures filtrées par RLS ;
   - RPC pour les opérations métier (réservations, administration).

   Il n’est chargé par aucune page publique pour l’instant : la démonstration
   locale reste le mode par défaut. Voir SUPABASE_VERCEL_GUIDE.md.

   Aucune clé service_role ne doit être utilisée ici.
   ========================================================================== */

window.ThreeAresliSupabase = (function () {
  "use strict";

  var CONFIG = window.THREE_ARESLI_CONFIG || {};
  var SESSION_KEY = "3aresli_supabase_session";
  var EXPIRY_MARGIN_SECONDS = 45;

  function SupabaseError(message, status, code, details) {
    this.name = "SupabaseError";
    this.message = message;
    this.status = status || 0;
    this.code = code || "";
    this.details = details || null;
  }
  SupabaseError.prototype = Object.create(Error.prototype);
  SupabaseError.prototype.constructor = SupabaseError;

  function normalizeUrl(value) {
    return String(value || "")
      .trim()
      .replace(/\/+$/, "");
  }

  function isConfigured() {
    var url = normalizeUrl(CONFIG.supabaseUrl);
    var key = String(CONFIG.supabaseAnonKey || "").trim();
    return /^https:\/\/[a-z0-9.-]+$/i.test(url) && key.length > 20;
  }

  function requireConfigured() {
    if (!isConfigured()) {
      throw new SupabaseError(
        "Supabase n’est pas configuré. Renseignez supabaseUrl et supabaseAnonKey dans 3aresli-config.js.",
        0,
        "not_configured"
      );
    }
  }

  function readSession() {
    try {
      var raw = window.localStorage.getItem(SESSION_KEY);
      if (!raw) {
        return null;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.access_token) {
        return null;
      }
      return parsed;
    } catch (error) {
      return null;
    }
  }

  function writeSession(payload) {
    if (!payload || !payload.access_token) {
      return null;
    }
    var expiresIn = Number(payload.expires_in || 3600);
    var session = {
      access_token: payload.access_token,
      refresh_token: payload.refresh_token || "",
      token_type: payload.token_type || "bearer",
      expires_at: Math.floor(Date.now() / 1000) + expiresIn,
      user: payload.user || null
    };
    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (error) {
      throw new SupabaseError(
        "Impossible d’enregistrer la session Supabase dans ce navigateur.",
        0,
        "storage_unavailable"
      );
    }
    return session;
  }

  function clearSession() {
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch (error) {
      /* Le nettoyage best-effort ne doit pas masquer l’erreur d’origine. */
    }
  }

  function sessionNeedsRefresh(session) {
    if (!session || !session.expires_at) {
      return false;
    }
    return Math.floor(Date.now() / 1000) >= session.expires_at - EXPIRY_MARGIN_SECONDS;
  }

  function authHeaders(session) {
    var headers = {
      apikey: String(CONFIG.supabaseAnonKey || "").trim(),
      "Content-Type": "application/json"
    };
    if (session && session.access_token) {
      headers.Authorization = "Bearer " + session.access_token;
    }
    return headers;
  }

  function parseBody(response) {
    return response.text().then(function (text) {
      if (!text) {
        return null;
      }
      try {
        return JSON.parse(text);
      } catch (error) {
        return text;
      }
    });
  }

  function toError(response, body) {
    var message =
      (body && (body.message || body.error_description || body.error || body.hint)) ||
      response.statusText ||
      "Erreur Supabase";
    return new SupabaseError(
      String(message),
      response.status,
      (body && (body.code || body.error_code)) || "",
      body
    );
  }

  function rawRequest(path, options) {
    requireConfigured();
    var opts = options || {};
    var headers = authHeaders(opts.session);
    Object.keys(opts.headers || {}).forEach(function (key) {
      headers[key] = opts.headers[key];
    });
    return fetch(normalizeUrl(CONFIG.supabaseUrl) + path, {
      method: opts.method || "GET",
      headers: headers,
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
      mode: "cors",
      credentials: "omit",
      cache: "no-store"
    }).then(function (response) {
      return parseBody(response).then(function (body) {
        if (!response.ok) {
          throw toError(response, body);
        }
        return body;
      });
    });
  }

  function refreshSession() {
    var current = readSession();
    if (!current || !current.refresh_token) {
      clearSession();
      return Promise.reject(
        new SupabaseError("Session expirée. Reconnectez-vous.", 401, "session_expired")
      );
    }
    return rawRequest("/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      body: { refresh_token: current.refresh_token },
      session: null
    })
      .then(function (payload) {
        return writeSession(payload);
      })
      .catch(function (error) {
        clearSession();
        throw error;
      });
  }

  function request(path, options) {
    var opts = options || {};
    var session = opts.session === null ? null : readSession();
    if (session && sessionNeedsRefresh(session) && !opts.noRefresh) {
      return refreshSession().then(function (fresh) {
        return request(path, Object.assign({}, opts, { session: fresh, noRefresh: true }));
      });
    }
    return rawRequest(path, Object.assign({}, opts, { session: session })).catch(function (error) {
      if (error.status === 401 && session && session.refresh_token && !opts.noRefresh) {
        return refreshSession().then(function (fresh) {
          return rawRequest(path, Object.assign({}, opts, { session: fresh }));
        });
      }
      throw error;
    });
  }

  /* ------------------------------------------------------------------------
     Authentification
     ------------------------------------------------------------------------ */

  function signUp(input) {
    var payload = {
      email: String(input.email || "").trim(),
      password: input.password,
      data: {
        first_name: input.firstName || "",
        last_name: input.lastName || "",
        role: input.role === "prestataire" ? "prestataire" : "client",
        phone: input.phone || "",
        business_name: input.businessName || "",
        category: input.category || "",
        governorate: input.governorate || "",
        city: input.city || "",
        zone: input.zone || ""
      },
      gotrue_meta_security: {}
    };
    return rawRequest("/auth/v1/signup", {
      method: "POST",
      body: payload,
      session: null
    }).then(function (result) {
      if (result && result.access_token) {
        writeSession(result);
      }
      return {
        user: (result && result.user) || null,
        needsEmailConfirmation: !(result && result.access_token)
      };
    });
  }

  function signIn(email, password) {
    return rawRequest("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: { email: String(email || "").trim(), password: password },
      session: null
    }).then(function (payload) {
      return writeSession(payload);
    });
  }

  function signOut() {
    var current = readSession();
    if (!current) {
      return Promise.resolve();
    }
    return rawRequest("/auth/v1/logout", {
      method: "POST",
      headers: authHeaders(current),
      session: current
    })
      .catch(function () {
        /* Le jeton local est effacé même si le serveur est injoignable. */
      })
      .then(function () {
        clearSession();
      });
  }

  function getUser() {
    return request("/auth/v1/user").then(function (user) {
      var current = readSession();
      if (current && user) {
        current.user = user;
        try {
          window.localStorage.setItem(SESSION_KEY, JSON.stringify(current));
        } catch (error) {
          /* La session reste utilisable en mémoire pour cette requête. */
        }
      }
      return user;
    });
  }

  function updateProfileNames(firstName, lastName, phone) {
    return request("/auth/v1/user", {
      method: "PUT",
      body: {
        data: {
          first_name: firstName,
          last_name: lastName,
          phone: phone || ""
        }
      }
    });
  }

  function sendPasswordReset(email) {
    var redirect = String(CONFIG.siteUrl || window.location.origin).replace(/\/+$/, "");
    return rawRequest("/auth/v1/recover", {
      method: "POST",
      body: { email: String(email || "").trim(), redirect_to: redirect + "/connexion.html" },
      session: null
    });
  }

  /* ------------------------------------------------------------------------
     PostgREST
     ------------------------------------------------------------------------ */

  function encodeFilterValue(value) {
    if (Array.isArray(value)) {
      return "in.(" + value.map(encodeFilterValue).join(",") + ")";
    }
    return String(value);
  }

  function buildQuery(options) {
    var opts = options || {};
    var query = new URLSearchParams();
    if (opts.select) {
      query.set("select", opts.select);
    }
    if (opts.order) {
      query.set("order", opts.order);
    }
    if (opts.limit) {
      query.set("limit", String(opts.limit));
    }
    if (opts.offset) {
      query.set("offset", String(opts.offset));
    }
    Object.keys(opts.filters || {}).forEach(function (key) {
      var value = opts.filters[key];
      if (value === undefined || value === null) {
        return;
      }
      if (typeof value === "object" && !Array.isArray(value) && value.op) {
        query.set(key, value.op + "." + encodeFilterValue(value.value));
        return;
      }
      query.set(key, "eq." + encodeFilterValue(value));
    });
    Object.keys(opts.raw || {}).forEach(function (key) {
      query.set(key, opts.raw[key]);
    });
    return query.toString();
  }

  function rest(table, options) {
    var opts = options || {};
    var query = buildQuery(opts);
    var path = "/rest/v1/" + encodeURIComponent(table) + (query ? "?" + query : "");
    var headers = { Accept: "application/json" };
    if (opts.prefer) {
      headers.Prefer = opts.prefer;
    }
    return request(path, {
      method: opts.method || "GET",
      headers: headers,
      body: opts.body
    });
  }

  function select(table, options) {
    return rest(table, Object.assign({}, options, { method: "GET" }));
  }

  function insert(table, rows, options) {
    return rest(
      table,
      Object.assign({}, options, {
        method: "POST",
        body: rows,
        prefer: "return=representation"
      })
    );
  }

  function update(table, filters, values, options) {
    return rest(
      table,
      Object.assign({}, options, {
        method: "PATCH",
        filters: filters,
        body: values,
        prefer: "return=representation"
      })
    );
  }

  function remove(table, filters, options) {
    return rest(
      table,
      Object.assign({}, options, {
        method: "DELETE",
        filters: filters,
        prefer: "return=representation"
      })
    );
  }

  function rpc(name, args) {
    return request("/rest/v1/rpc/" + encodeURIComponent(name), {
      method: "POST",
      headers: (function () {
        var headers = authHeaders(readSession());
        headers.Accept = "application/json";
        return headers;
      })(),
      body: args || {}
    });
  }

  function isAdmin() {
    return rpc("is_admin", {}).then(function (value) {
      return value === true;
    });
  }

  return {
    SupabaseError: SupabaseError,
    isConfigured: isConfigured,
    config: function () {
      return {
        url: normalizeUrl(CONFIG.supabaseUrl),
        siteUrl: String(CONFIG.siteUrl || "").replace(/\/+$/, ""),
        mode: CONFIG.mode || "local"
      };
    },
    session: readSession,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    getUser: getUser,
    updateProfileNames: updateProfileNames,
    sendPasswordReset: sendPasswordReset,
    refreshSession: refreshSession,
    select: select,
    insert: insert,
    update: update,
    remove: remove,
    rpc: rpc,
    isAdmin: isAdmin
  };
})();
