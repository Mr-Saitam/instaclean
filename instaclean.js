/*!
 * InstaClean v1.0.0
 * Descubrí quién no te sigue en Instagram, dejá de seguirlos o quitalos de tus seguidores.
 * Se ejecuta 100% en tu navegador, con tu sesión. No envía datos a ningún servidor externo.
 * Licencia MIT.
 */
(() => {
  'use strict';

  const APP = 'InstaClean';
  const VERSION = '1.0.0';
  const NS = 'instaclean';

  // ---------------------------------------------------------------------------
  // Idioma
  // ---------------------------------------------------------------------------
  const detectLang = () => ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
  let LANG = (() => {
    try {
      const saved = JSON.parse(localStorage.getItem('instaclean:lang'));
      if (saved === 'es' || saved === 'en') return saved;
    } catch {
      /* sin preferencia guardada */
    }
    return detectLang();
  })();
  const STRINGS = {
    es: {
      wrongSite: `${APP}: abrí https://www.instagram.com, iniciá sesión y volvé a pegar el script en la consola.`,
      notLogged: 'No encontré una sesión iniciada. Iniciá sesión en Instagram y recargá la página.',
      subtitle: 'Limpiador de seguidores para Instagram',
      tagline: 'Descubrí quién no te sigue de vuelta y limpiá tu cuenta en pocos clics.',
      startBtn: 'Escanear mi cuenta',
      privacy: 'Todo ocurre en tu navegador con tu sesión. No se envía nada a servidores externos.',
      tip1: 'El escaneo tarda más cuantas más cuentas tengas (aprox. 1 min cada 1.500).',
      tip2: 'Las acciones van despacio a propósito para que Instagram no bloquee tu cuenta.',
      scanning: 'Escaneando…',
      following: 'Seguidos',
      followers: 'Seguidores',
      scanLimited: (s) => `Instagram pidió una pausa. Reintentando en ${s}…`,
      cancel: 'Cancelar',
      tabNotBack: 'No te siguen',
      tabFans: 'No los seguís',
      tabWhitelist: 'Lista blanca',
      search: 'Buscar usuario o nombre…',
      selectAll: 'Seleccionar todo',
      exportCsv: 'Exportar CSV',
      copyNames: 'Copiar usuarios',
      copied: 'Copiado al portapapeles',
      rescan: 'Volver a escanear',
      settings: 'Ajustes',
      close: 'Cerrar',
      showMore: (n) => `Mostrar ${n} más`,
      empty: {
        notBack: '¡Todos los que seguís te siguen de vuelta! 🎉',
        fans: 'Seguís a todos tus seguidores.',
        whitelist: 'Tu lista blanca está vacía. Tocá la ☆ de una cuenta para protegerla de acciones masivas.',
        search: 'Sin resultados para esa búsqueda.',
      },
      private: 'Privada',
      verified: 'Verificada',
      protect: 'Agregar a lista blanca',
      unprotect: 'Quitar de lista blanca',
      unfollowBtn: (n) => `Dejar de seguir (${n})`,
      removeBtn: (n) => `Quitar seguidor (${n})`,
      unwhitelistBtn: (n) => `Quitar de lista blanca (${n})`,
      confirmUnfollowTitle: (n) => `¿Dejar de seguir a ${n} ${n === 1 ? 'cuenta' : 'cuentas'}?`,
      confirmRemoveTitle: (n) => `¿Quitar ${n} ${n === 1 ? 'seguidor' : 'seguidores'}?`,
      confirmUnfollowText: 'Vas a dejar de seguirlas. Si alguna es privada, tendrás que volver a enviar solicitud para verla.',
      confirmRemoveText: 'Dejarán de seguirte sin recibir ninguna notificación. Podrán volver a seguirte si quieren.',
      confirmEta: (t) => `Tiempo estimado: ${t}. Podés detenerlo en cualquier momento.`,
      confirm: 'Confirmar',
      working: (verb, u, i, n) => `${verb} @${u} (${i}/${n})`,
      verbUnfollow: 'Dejando de seguir a',
      verbRemove: 'Quitando a',
      pauseSafety: (t) => `Pausa de seguridad: ${t}`,
      pauseLimit: (t) => `Instagram limitó las acciones. Reintentando en ${t}`,
      stop: 'Detener',
      stopping: 'Deteniendo…',
      doneSummary: (ok, fail) => `Listo: ${ok} correctas${fail ? `, ${fail} con error` : ''}.`,
      stoppedLimit: 'Instagram bloqueó las acciones temporalmente. Esperá unas horas antes de seguir.',
      stoppedAuth: 'Se perdió la sesión. Recargá Instagram e iniciá sesión de nuevo.',
      scanError: 'No se pudo leer tu cuenta. Recargá la página e intentá de nuevo.',
      settingsTitle: 'Ajustes',
      sLang: 'Idioma',
      settingsHint: 'Valores más bajos van más rápido pero aumentan el riesgo de que Instagram bloquee acciones.',
      sDelay: 'Espera entre acciones (segundos)',
      sBatch: 'Acciones antes de una pausa larga',
      sPause: 'Duración de la pausa larga (minutos)',
      sCooldown: 'Espera si Instagram limita (minutos)',
      save: 'Guardar',
      reset: 'Restablecer',
      lastScan: (d) => `Escaneado ${d}`,
      counts: (a, b) => `${a} seguidores · ${b} seguidos`,
    },
    en: {
      wrongSite: `${APP}: open https://www.instagram.com, log in and paste the script in the console again.`,
      notLogged: 'No logged-in session found. Log in to Instagram and reload the page.',
      subtitle: 'Follower cleaner for Instagram',
      tagline: "See who doesn't follow you back and clean up your account in a few clicks.",
      startBtn: 'Scan my account',
      privacy: 'Everything runs in your browser with your own session. Nothing is sent to external servers.',
      tip1: 'Scanning takes longer the more accounts you have (about 1 min per 1,500).',
      tip2: 'Actions are intentionally slow so Instagram does not block your account.',
      scanning: 'Scanning…',
      following: 'Following',
      followers: 'Followers',
      scanLimited: (s) => `Instagram asked for a break. Retrying in ${s}…`,
      cancel: 'Cancel',
      tabNotBack: "Don't follow back",
      tabFans: "You don't follow",
      tabWhitelist: 'Whitelist',
      search: 'Search username or name…',
      selectAll: 'Select all',
      exportCsv: 'Export CSV',
      copyNames: 'Copy usernames',
      copied: 'Copied to clipboard',
      rescan: 'Scan again',
      settings: 'Settings',
      close: 'Close',
      showMore: (n) => `Show ${n} more`,
      empty: {
        notBack: 'Everyone you follow follows you back! 🎉',
        fans: 'You follow all of your followers.',
        whitelist: 'Your whitelist is empty. Tap the ☆ on an account to protect it from bulk actions.',
        search: 'No results for that search.',
      },
      private: 'Private',
      verified: 'Verified',
      protect: 'Add to whitelist',
      unprotect: 'Remove from whitelist',
      unfollowBtn: (n) => `Unfollow (${n})`,
      removeBtn: (n) => `Remove follower (${n})`,
      unwhitelistBtn: (n) => `Remove from whitelist (${n})`,
      confirmUnfollowTitle: (n) => `Unfollow ${n} ${n === 1 ? 'account' : 'accounts'}?`,
      confirmRemoveTitle: (n) => `Remove ${n} ${n === 1 ? 'follower' : 'followers'}?`,
      confirmUnfollowText: "You will stop following them. For private accounts you'll need to request again to see their posts.",
      confirmRemoveText: "They will stop following you and won't be notified. They can follow you again if they want.",
      confirmEta: (t) => `Estimated time: ${t}. You can stop at any moment.`,
      confirm: 'Confirm',
      working: (verb, u, i, n) => `${verb} @${u} (${i}/${n})`,
      verbUnfollow: 'Unfollowing',
      verbRemove: 'Removing',
      pauseSafety: (t) => `Safety pause: ${t}`,
      pauseLimit: (t) => `Instagram rate-limited actions. Retrying in ${t}`,
      stop: 'Stop',
      stopping: 'Stopping…',
      doneSummary: (ok, fail) => `Done: ${ok} succeeded${fail ? `, ${fail} failed` : ''}.`,
      stoppedLimit: 'Instagram temporarily blocked actions. Wait a few hours before continuing.',
      stoppedAuth: 'Session lost. Reload Instagram and log in again.',
      scanError: 'Could not read your account. Reload the page and try again.',
      settingsTitle: 'Settings',
      sLang: 'Language',
      settingsHint: 'Lower values are faster but increase the risk of Instagram blocking actions.',
      sDelay: 'Wait between actions (seconds)',
      sBatch: 'Actions before a long pause',
      sPause: 'Long pause duration (minutes)',
      sCooldown: 'Wait when Instagram rate-limits (minutes)',
      save: 'Save',
      reset: 'Reset',
      lastScan: (d) => `Scanned ${d}`,
      counts: (a, b) => `${a} followers · ${b} following`,
    },
  };
  let T = STRINGS[LANG];

  // ---------------------------------------------------------------------------
  // Comprobaciones iniciales
  // ---------------------------------------------------------------------------
  if (!/(^|\.)instagram\.com$/.test(location.hostname)) {
    alert(T.wrongSite);
    return;
  }
  if (window[`__${NS}`]) {
    window[`__${NS}`].open();
    return;
  }

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const rand = (min, max) => Math.floor(min + Math.random() * (max - min + 1));
  const fmtNum = (n) => Number(n || 0).toLocaleString(LANG);

  const fmtTime = (ms) => {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h) return `${h} h ${m} min`;
    if (m) return `${m}:${String(s).padStart(2, '0')} min`;
    return `${s} s`;
  };

  const getCookie = (name) => {
    const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return m ? decodeURIComponent(m[1]) : null;
  };

  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(`${NS}:${key}`);
        return v === null ? fallback : JSON.parse(v);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(`${NS}:${key}`, JSON.stringify(value));
      } catch {
        /* almacenamiento no disponible */
      }
    },
  };

  // Espera cancelable con aviso del tiempo restante.
  async function wait(ms, shouldStop, onTick) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
      if (shouldStop && shouldStop()) return false;
      if (onTick) onTick(end - Date.now());
      await sleep(Math.min(500, end - Date.now()));
    }
    return true;
  }

  // ---------------------------------------------------------------------------
  // Ajustes
  // ---------------------------------------------------------------------------
  const DEFAULT_SETTINGS = {
    delay: 6, // segundos entre acciones (se le suma un poco de azar)
    batch: 10, // acciones antes de una pausa larga
    pause: 5, // minutos de pausa larga
    cooldown: 15, // minutos de espera si Instagram limita
  };
  let settings = { ...DEFAULT_SETTINGS, ...store.get('settings', {}) };

  // ---------------------------------------------------------------------------
  // API de Instagram (los mismos endpoints que usa instagram.com)
  // ---------------------------------------------------------------------------
  const API = 'https://www.instagram.com/api/v1';
  const IG_APP_ID = '936619743392459';
  const IG_ASBD_ID = '359341';
  const webSessionId = [0, 0, 0]
    .map(() => Math.random().toString(36).slice(2, 8).padEnd(6, '0'))
    .join(':');
  let wwwClaim = null;

  function getClaim() {
    if (wwwClaim === null) {
      try {
        wwwClaim = sessionStorage.getItem('www-claim-v2') || '0';
      } catch {
        wwwClaim = '0';
      }
    }
    return wwwClaim;
  }

  function rememberClaim(res) {
    const claim = res.headers.get('x-ig-set-www-claim');
    if (!claim) return;
    wwwClaim = claim;
    try {
      sessionStorage.setItem('www-claim-v2', claim);
    } catch {
      /* ignorar */
    }
  }

  function igHeaders(extra = {}) {
    const headers = {
      'X-IG-App-ID': IG_APP_ID,
      'X-ASBD-ID': IG_ASBD_ID,
      'X-IG-WWW-Claim': getClaim(),
      'X-Web-Session-ID': webSessionId,
      'X-Requested-With': 'XMLHttpRequest',
      Accept: '*/*',
      ...extra,
    };
    const csrf = getCookie('csrftoken');
    if (csrf) headers['X-CSRFToken'] = csrf;
    return headers;
  }

  async function readJson(res) {
    const text = await res.text().catch(() => '');
    try {
      return JSON.parse(text.replace(/^for \(;;\);/, ''));
    } catch {
      return null;
    }
  }

  const LIMIT_RE = /feedback_required|checkpoint|action_blocked|try again later|rate limit|wait a few minutes|please wait/i;

  class ApiError extends Error {
    constructor(kind, message) {
      super(message);
      this.kind = kind; // 'auth' | 'limit' | 'http' | 'cancel'
    }
  }

  async function apiGet(url) {
    const res = await fetch(url, { credentials: 'include', headers: igHeaders() });
    rememberClaim(res);
    const data = await readJson(res);
    if (res.status === 401 || data?.require_login) throw new ApiError('auth', `HTTP ${res.status}`);
    // Instagram responde con su página HTML (no JSON) cuando está limitando.
    if (res.status === 429 || data === null || data?.spam || LIMIT_RE.test(data?.message || '')) {
      throw new ApiError('limit', `HTTP ${res.status}`);
    }
    if (!res.ok || data.status === 'fail') throw new ApiError('http', data?.message || `HTTP ${res.status}`);
    return data;
  }

  // fb_dtsg / lsd: tokens de sesión que la web de Instagram envía en sus escrituras.
  let tokensCache = null;
  function tokensFromHtml(html) {
    const fbDtsg =
      /"DTSGInitialData",\[\],\{"token":"([^"]+)"/.exec(html)?.[1] ||
      /"dtsg":\{"token":"([^"]+)"/.exec(html)?.[1];
    if (!fbDtsg) return null;
    return { fbDtsg, revision: /"client_revision":(\d+)/.exec(html)?.[1] };
  }

  async function getTokens() {
    if (tokensCache) return tokensCache;
    try {
      const req = window.require;
      if (typeof req === 'function') {
        const fbDtsg = req('DTSGInitialData')?.token;
        if (fbDtsg) {
          tokensCache = { fbDtsg, revision: String(req('SiteData')?.client_revision || '') || undefined };
          return tokensCache;
        }
      }
    } catch {
      /* registro de módulos no disponible */
    }
    tokensCache = tokensFromHtml(document.documentElement.innerHTML);
    if (!tokensCache) {
      try {
        const res = await fetch('https://www.instagram.com/', { credentials: 'include' });
        tokensCache = tokensFromHtml(await res.text());
      } catch {
        /* sin tokens: se intenta igual */
      }
    }
    return tokensCache;
  }

  const jazoest = (s) => {
    let sum = 0;
    for (let i = 0; i < s.length; i++) sum += s.charCodeAt(i);
    return `2${sum}`;
  };

  /**
   * type: 'unfollow' (dejar de seguir) | 'remove' (quitar seguidor)
   * Devuelve { status: 'ok' | 'limit' | 'auth' | 'fail', detail? }
   */
  async function friendshipAction(type, userId) {
    const csrf = getCookie('csrftoken');
    if (!csrf) return { status: 'auth' };
    const tokens = await getTokens();
    const body = new URLSearchParams({
      container_module: 'profile',
      nav_chain: 'PolarisProfilePostsTabRoot:profilePage:1:via_cold_start',
      user_id: userId,
    });
    if (tokens) {
      body.set('jazoest', jazoest(tokens.fbDtsg));
      body.set('fb_dtsg', tokens.fbDtsg);
    }
    const extra = { 'Content-Type': 'application/x-www-form-urlencoded' };
    if (tokens?.revision) extra['X-Instagram-AJAX'] = tokens.revision;

    const path = type === 'unfollow' ? `destroy/${userId}` : `remove_follower/${userId}`;
    let res;
    try {
      res = await fetch(`${API}/friendships/${path}/`, {
        method: 'POST',
        credentials: 'include',
        headers: igHeaders(extra),
        body: body.toString(),
      });
    } catch (e) {
      return { status: 'fail', detail: String(e) };
    }
    rememberClaim(res);
    const data = await readJson(res);
    const errText = `${JSON.stringify(data?.errors ?? data?.error ?? '')} ${data?.message ?? ''} ${data?.feedback_message ?? ''}`.trim();

    if (res.status === 401 || data?.require_login) return { status: 'auth' };
    if (res.status === 429 || data?.spam || LIMIT_RE.test(errText) || (res.ok && data === null)) {
      return { status: 'limit', detail: errText };
    }
    if (!res.ok || !data || data.status !== 'ok') return { status: 'fail', detail: `HTTP ${res.status} ${errText}` };
    const fs = data.friendship_status;
    if (type === 'unfollow' && fs && (fs.following === true || fs.outgoing_request === true)) {
      return { status: 'fail', detail: 'still following' };
    }
    if (type === 'remove' && fs && fs.followed_by === true) {
      return { status: 'fail', detail: 'still a follower' };
    }
    return { status: 'ok' };
  }

  async function getViewer(id) {
    try {
      const data = await apiGet(`${API}/users/${id}/info/`);
      const u = data.user || {};
      return {
        id,
        username: u.username || '',
        followers: u.follower_count ?? null,
        following: u.following_count ?? null,
      };
    } catch {
      return { id, username: '', followers: null, following: null };
    }
  }

  const toUser = (u) => ({
    id: String(u.pk_id ?? u.pk),
    username: u.username,
    fullName: u.full_name || '',
    pic: u.profile_pic_url || '',
    isPrivate: !!u.is_private,
    isVerified: !!u.is_verified,
  });

  async function fetchList(kind, viewerId, ctl, onProgress) {
    const users = new Map();
    let maxId = null;
    let page = 0;
    let retries = 0;
    while (page < 2000) {
      if (ctl.cancelled) throw new ApiError('cancel', 'cancelled');
      let url = `${API}/friendships/${viewerId}/${kind}/?count=50&search_surface=follow_list_page`;
      if (maxId) url += `&max_id=${encodeURIComponent(maxId)}`;

      let data;
      try {
        data = await apiGet(url);
        retries = 0;
      } catch (e) {
        if (e.kind === 'limit' && retries < 4) {
          retries++;
          await wait(30000 * retries, () => ctl.cancelled, (left) => onProgress(users.size, left));
          continue;
        }
        throw e;
      }

      for (const raw of data.users || []) {
        const u = toUser(raw);
        users.set(u.id, u);
      }
      page++;
      onProgress(users.size, 0);

      maxId = data.next_max_id;
      if (!maxId) break;
      await wait(page % 10 === 0 ? rand(6000, 9000) : rand(700, 1500), () => ctl.cancelled);
    }
    return users;
  }

  // ---------------------------------------------------------------------------
  // Estado
  // ---------------------------------------------------------------------------
  const viewerId = getCookie('ds_user_id');
  const state = {
    view: 'start', // start | scanning | results
    viewer: null,
    following: new Map(),
    followers: new Map(),
    scannedAt: null,
    tab: 'notBack', // notBack | fans | whitelist
    query: '',
    limit: 100,
    selected: new Set(),
    whitelist: new Set(store.get(`whitelist:${viewerId}`, [])),
    done: new Set(),
    scan: null,
    run: null,
    status: null, // { text, tone: 'info'|'ok'|'warn'|'error', progress }
  };

  const saveWhitelist = () => store.set(`whitelist:${viewerId}`, [...state.whitelist]);

  function listFor(tab) {
    const { following, followers, whitelist, done } = state;
    if (tab === 'notBack') {
      return [...following.values()].filter((u) => !followers.has(u.id) && !whitelist.has(u.id) && !done.has(u.id));
    }
    if (tab === 'fans') {
      return [...followers.values()].filter((u) => !following.has(u.id) && !whitelist.has(u.id) && !done.has(u.id));
    }
    const all = new Map([...followers, ...following]);
    return [...whitelist].map((id) => all.get(id)).filter(Boolean);
  }

  function filtered() {
    const q = state.query.trim().toLowerCase().replace(/^@/, '');
    const list = listFor(state.tab);
    if (!q) return list;
    return list.filter((u) => u.username.toLowerCase().includes(q) || u.fullName.toLowerCase().includes(q));
  }

  // ---------------------------------------------------------------------------
  // DOM
  // ---------------------------------------------------------------------------
  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k in el && typeof v !== 'string') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat(Infinity)) {
      if (c === null || c === undefined || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  // Íconos SVG (construidos con DOM para respetar las políticas de seguridad de la página).
  const SVG_NS = 'http://www.w3.org/2000/svg';
  function icon(paths, size = 18) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    for (const d of [].concat(paths)) {
      const p = document.createElementNS(SVG_NS, 'path');
      p.setAttribute('d', d);
      svg.append(p);
    }
    return svg;
  }
  const ICONS = {
    close: 'M18 6 6 18M6 6l12 12',
    gear: [
      'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
      'M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z',
    ],
    search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.3-4.3'],
    star: 'm12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z',
    refresh: ['M21 12a9 9 0 1 1-2.6-6.4L21 8', 'M21 3v5h-5'],
    download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'],
    copy: ['M20 9h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2Z', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1'],
    check: 'M20 6 9 17l-5-5',
    lock: ['M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Z', 'M7 11V7a5 5 0 0 1 10 0v4'],
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z',
  };

  const CSS = `
    :host { all: initial; }
    * { box-sizing: border-box; }
    .ic {
      --bg: #ffffff; --bg2: #f5f6f8; --bg3: #eceef1; --fg: #0f1419; --fg2: #5b6470; --line: #e3e6ea;
      --accent: #0095f6; --accent-fg: #ffffff; --danger: #ed4956; --ok: #1f9d55; --warn: #c27c0e;
      --radius: 14px; --shadow: 0 24px 60px rgba(0,0,0,.25);
      position: fixed; inset: 0; z-index: 2147483647; display: flex; align-items: center; justify-content: center;
      background: rgba(10, 12, 16, .55); backdrop-filter: blur(3px);
      font: 14px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: var(--fg); -webkit-font-smoothing: antialiased;
    }
    @media (prefers-color-scheme: dark) {
      .ic { --bg: #16181c; --bg2: #1e2126; --bg3: #272b31; --fg: #eef1f4; --fg2: #9aa3ad; --line: #2c3036; --shadow: 0 24px 60px rgba(0,0,0,.6); }
    }
    .panel {
      width: min(720px, calc(100vw - 24px)); height: min(820px, calc(100vh - 24px));
      background: var(--bg); border-radius: 20px; box-shadow: var(--shadow);
      display: flex; flex-direction: column; overflow: hidden; position: relative;
    }
    header { display: flex; align-items: center; gap: 12px; padding: 16px 18px; border-bottom: 1px solid var(--line); }
    .logo {
      width: 34px; height: 34px; border-radius: 10px; flex: none; display: grid; place-items: center; color: #fff;
      background: linear-gradient(135deg, #feda75, #fa7e1e 30%, #d62976 60%, #962fbf 85%, #4f5bd5);
    }
    .title { font-weight: 700; font-size: 16px; }
    .subtitle { color: var(--fg2); font-size: 12.5px; }
    .grow { flex: 1; min-width: 0; }
    button { font: inherit; color: inherit; cursor: pointer; border: 0; background: none; }
    button:disabled { cursor: not-allowed; opacity: .5; }
    .icon-btn { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; color: var(--fg2); }
    .icon-btn:hover { background: var(--bg2); color: var(--fg); }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      height: 40px; padding: 0 18px; border-radius: 10px; font-weight: 600; background: var(--bg3);
    }
    .btn:hover:not(:disabled) { filter: brightness(.96); }
    .btn.primary { background: var(--accent); color: var(--accent-fg); }
    .btn.danger { background: var(--danger); color: #fff; }
    .btn.ghost { background: transparent; color: var(--fg2); height: 34px; padding: 0 10px; font-weight: 500; font-size: 13px; }
    .btn.ghost:hover { background: var(--bg2); color: var(--fg); }
    .btn.lg { height: 48px; padding: 0 26px; font-size: 15px; }
    main { flex: 1; min-height: 0; display: flex; flex-direction: column; }

    .hero { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 32px; gap: 18px; }
    .hero h1 { margin: 0; font-size: 24px; letter-spacing: -.02em; }
    .hero p { margin: 0; color: var(--fg2); max-width: 420px; }
    .tips { display: grid; gap: 8px; margin-top: 8px; max-width: 440px; text-align: left; }
    .tip { display: flex; gap: 10px; align-items: flex-start; color: var(--fg2); font-size: 13px; background: var(--bg2); padding: 10px 12px; border-radius: 10px; }
    .tip svg { flex: none; margin-top: 1px; color: var(--accent); }

    .progress { width: min(380px, 100%); height: 8px; border-radius: 99px; background: var(--bg3); overflow: hidden; }
    .progress > div { height: 100%; background: var(--accent); border-radius: 99px; transition: width .3s ease; }
    .progress.indeterminate > div { width: 35% !important; animation: slide 1.2s ease-in-out infinite; }
    @keyframes slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }
    .scan-stats { display: flex; gap: 28px; }
    .scan-stats b { display: block; font-size: 22px; }
    .scan-stats span { color: var(--fg2); font-size: 12.5px; }
    .muted { color: var(--fg2); font-size: 13px; }

    .tabs { display: flex; gap: 4px; padding: 10px 14px 0; border-bottom: 1px solid var(--line); overflow-x: auto; }
    .tab { padding: 10px 12px; border-bottom: 2px solid transparent; color: var(--fg2); font-weight: 600; white-space: nowrap; display: flex; gap: 8px; align-items: center; }
    .tab:hover { color: var(--fg); }
    .tab.active { color: var(--fg); border-color: var(--fg); }
    .count { background: var(--bg3); color: var(--fg2); border-radius: 99px; padding: 1px 8px; font-size: 12px; font-weight: 600; }
    .tab.active .count { background: var(--fg); color: var(--bg); }

    .toolbar { display: flex; gap: 8px; align-items: center; padding: 12px 14px; flex-wrap: wrap; }
    .searchbox { flex: 1; min-width: 180px; display: flex; align-items: center; gap: 8px; background: var(--bg2); border-radius: 10px; padding: 0 12px; height: 38px; color: var(--fg2); }
    .searchbox input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; font: inherit; color: var(--fg); }
    .selectbar { display: flex; align-items: center; gap: 10px; padding: 0 14px 8px; color: var(--fg2); font-size: 13px; }

    .list { flex: 1; overflow-y: auto; padding: 0 8px 8px; overscroll-behavior: contain; }
    .row { display: flex; align-items: center; gap: 12px; padding: 8px 8px; border-radius: 12px; cursor: pointer; user-select: none; }
    .row:hover { background: var(--bg2); }
    .row.sel { background: color-mix(in srgb, var(--accent) 10%, transparent); }
    .avatar { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; background: var(--bg3); flex: none; }
    .uname { font-weight: 600; color: var(--fg); text-decoration: none; display: inline-flex; align-items: center; gap: 4px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .uname:hover { text-decoration: underline; }
    .fname { color: var(--fg2); font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .badges { display: flex; gap: 6px; margin-top: 2px; }
    .badge { font-size: 11px; font-weight: 600; color: var(--fg2); background: var(--bg3); border-radius: 6px; padding: 1px 6px; display: inline-flex; align-items: center; gap: 4px; }
    .badge.v { color: var(--accent); }
    .star { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; color: var(--fg2); flex: none; }
    .star:hover { background: var(--bg3); color: var(--fg); }
    .star.on { color: #f5b301; }
    .star.on svg { fill: currentColor; }

    .check { width: 20px; height: 20px; border-radius: 6px; border: 2px solid var(--line); flex: none; display: grid; place-items: center; color: #fff; transition: all .12s; }
    .check.on { background: var(--accent); border-color: var(--accent); }
    .check.mixed { background: var(--accent); border-color: var(--accent); }
    .check.mixed::after { content: ''; width: 10px; height: 2px; background: #fff; border-radius: 2px; }
    .check svg { display: none; }
    .check.on svg { display: block; }
    .selall { display: inline-flex; align-items: center; gap: 8px; cursor: pointer; color: var(--fg); font-weight: 500; }

    .empty { padding: 60px 24px; text-align: center; color: var(--fg2); }
    .more { display: flex; justify-content: center; padding: 10px; }

    footer { border-top: 1px solid var(--line); padding: 12px 14px; display: flex; align-items: center; gap: 12px; min-height: 66px; }
    .status { flex: 1; min-width: 0; font-size: 13px; color: var(--fg2); }
    .status.ok { color: var(--ok); } .status.warn { color: var(--warn); } .status.error { color: var(--danger); }
    .status .progress { margin-top: 6px; width: 100%; height: 6px; }

    .modal-wrap { position: absolute; inset: 0; background: rgba(0,0,0,.4); display: grid; place-items: center; padding: 16px; z-index: 5; }
    .modal { background: var(--bg); border-radius: 16px; padding: 22px; width: min(420px, 100%); box-shadow: var(--shadow); display: grid; gap: 14px; }
    .modal h2 { margin: 0; font-size: 18px; }
    .modal p { margin: 0; color: var(--fg2); }
    .modal .actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px; }
    .field { display: grid; gap: 6px; }
    .field label { font-size: 13px; font-weight: 600; }
    .field input { height: 38px; border-radius: 10px; border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 0 12px; outline: 0; }
    .field input:focus { border-color: var(--accent); }
    .segmented { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; background: var(--bg2); border-radius: 12px; }
    .segmented button { height: 34px; border-radius: 9px; font-weight: 600; color: var(--fg2); }
    .segmented button:hover { color: var(--fg); }
    .segmented button.active { background: var(--bg); color: var(--fg); box-shadow: 0 1px 3px rgba(0,0,0,.12); }
    .divider { height: 1px; background: var(--line); margin: 2px 0; }

    .toast { position: absolute; left: 50%; bottom: 84px; transform: translateX(-50%); background: var(--fg); color: var(--bg); padding: 8px 14px; border-radius: 10px; font-size: 13px; font-weight: 500; z-index: 6; animation: pop .2s ease; }
    @keyframes pop { from { opacity: 0; transform: translate(-50%, 6px); } }

    @media (max-width: 560px) {
      .panel { width: 100vw; height: 100vh; border-radius: 0; }
      .hide-sm { display: none; }
    }
  `;

  // ---------------------------------------------------------------------------
  // Montaje
  // ---------------------------------------------------------------------------
  const host = h('div', { id: `${NS}-root` });
  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = CSS;
  const panel = h('div', { class: 'panel', role: 'dialog', 'aria-label': APP });
  const overlay = h('div', { class: 'ic' }, panel);
  shadow.append(style, overlay);

  const headerEl = h('header');
  const mainEl = h('main');
  const footerEl = h('footer');
  panel.append(headerEl, mainEl);

  let listEl = null;
  let tabsEl = null;
  let selectBarEl = null;
  let modalEl = null;

  function open() {
    if (!host.isConnected) document.body.append(host);
    document.documentElement.style.overflow = 'hidden';
    render();
  }

  function close() {
    if (state.run && !state.run.stopped) return toast(T.stop + '…');
    host.remove();
    document.documentElement.style.overflow = '';
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay && !modalEl) close();
  });
  shadow.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modalEl ? closeModal() : close();
  });

  let toastTimer = null;
  function toast(text) {
    shadow.querySelector('.toast')?.remove();
    const t = h('div', { class: 'toast' }, text);
    panel.append(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), 2200);
  }

  function setStatus(text, tone = 'info', progress = null) {
    state.status = text ? { text, tone, progress } : null;
    renderFooter();
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  function render() {
    renderHeader();
    if (state.view === 'start') renderStart();
    else if (state.view === 'scanning') renderScanning();
    else renderResults();
  }

  function renderHeader() {
    const v = state.viewer;
    let sub = T.subtitle;
    if (v && v.username) {
      sub = `@${v.username}`;
      if (v.followers !== null) sub += ` · ${T.counts(fmtNum(v.followers), fmtNum(v.following))}`;
    }
    headerEl.replaceChildren(
      ...[
      h('div', { class: 'logo' }, icon(ICONS.shield, 18)),
      h('div', { class: 'grow' }, h('div', { class: 'title' }, APP), h('div', { class: 'subtitle' }, sub)),
      state.view === 'results'
        ? h('button', { class: 'icon-btn', title: T.rescan, 'aria-label': T.rescan, onclick: startScan, disabled: !!state.run }, icon(ICONS.refresh))
        : null,
      h('button', { class: 'icon-btn', title: T.settings, 'aria-label': T.settings, onclick: () => openSettings() }, icon(ICONS.gear)),
      h('button', { class: 'icon-btn', title: T.close, 'aria-label': T.close, onclick: close }, icon(ICONS.close)),
      ].filter(Boolean)
    );
  }

  function renderStart() {
    footerEl.remove();
    mainEl.replaceChildren(
      h(
        'div',
        { class: 'hero' },
        h('h1', null, T.tagline),
        h('button', { class: 'btn primary lg', onclick: startScan }, icon(ICONS.search), T.startBtn),
        h(
          'div',
          { class: 'tips' },
          h('div', { class: 'tip' }, icon(ICONS.lock, 16), T.privacy),
          h('div', { class: 'tip' }, icon(ICONS.refresh, 16), T.tip1),
          h('div', { class: 'tip' }, icon(ICONS.shield, 16), T.tip2)
        )
      )
    );
  }

  let scanEls = null;
  function renderScanning() {
    footerEl.remove();
    scanEls = {
      bar: h('div', { style: 'width:0%' }),
      following: h('b', null, '0'),
      followers: h('b', null, '0'),
      note: h('div', { class: 'muted' }, ''),
    };
    const progress = h('div', { class: 'progress' }, scanEls.bar);
    scanEls.progress = progress;
    mainEl.replaceChildren(
      h(
        'div',
        { class: 'hero' },
        h('h1', null, T.scanning),
        progress,
        h(
          'div',
          { class: 'scan-stats' },
          h('div', null, scanEls.following, h('span', null, T.following)),
          h('div', null, scanEls.followers, h('span', null, T.followers))
        ),
        scanEls.note,
        h('button', { class: 'btn', onclick: () => state.scan && (state.scan.cancelled = true) }, T.cancel)
      )
    );
    updateScan();
  }

  function updateScan() {
    if (!scanEls || !state.scan) return;
    const s = state.scan;
    const v = state.viewer || {};
    scanEls.following.textContent = v.following != null ? `${fmtNum(s.following)} / ${fmtNum(v.following)}` : fmtNum(s.following);
    scanEls.followers.textContent = v.followers != null ? `${fmtNum(s.followers)} / ${fmtNum(v.followers)}` : fmtNum(s.followers);
    const total = (v.following || 0) + (v.followers || 0);
    if (total > 0) {
      scanEls.progress.classList.remove('indeterminate');
      scanEls.bar.style.width = `${Math.min(100, ((s.following + s.followers) / total) * 100).toFixed(1)}%`;
    } else {
      scanEls.progress.classList.add('indeterminate');
    }
    scanEls.note.textContent = s.waitLeft > 0 ? T.scanLimited(fmtTime(s.waitLeft)) : '';
  }

  function renderResults() {
    const q = state.query;
    const search = h('input', {
      type: 'search',
      placeholder: T.search,
      value: q,
      oninput: (e) => {
        state.query = e.target.value;
        state.limit = 100;
        renderList();
      },
    });
    tabsEl = h('nav', { class: 'tabs' });
    selectBarEl = h('div', { class: 'selectbar' });
    listEl = h('div', { class: 'list' });
    mainEl.replaceChildren(
      tabsEl,
      h(
        'div',
        { class: 'toolbar' },
        h('label', { class: 'searchbox' }, icon(ICONS.search, 16), search),
        h('button', { class: 'btn ghost', onclick: copyUsernames, title: T.copyNames }, icon(ICONS.copy, 16), h('span', { class: 'hide-sm' }, T.copyNames)),
        h('button', { class: 'btn ghost', onclick: exportCsv, title: T.exportCsv }, icon(ICONS.download, 16), h('span', { class: 'hide-sm' }, T.exportCsv))
      ),
      selectBarEl,
      listEl
    );
    panel.append(footerEl);
    renderTabs();
    renderList();
    renderFooter();
  }

  function renderTabs() {
    if (!tabsEl) return;
    const tabs = [
      ['notBack', T.tabNotBack],
      ['fans', T.tabFans],
      ['whitelist', T.tabWhitelist],
    ];
    tabsEl.replaceChildren(
      ...tabs.map(([id, label]) =>
        h(
          'button',
          {
            class: `tab${state.tab === id ? ' active' : ''}`,
            disabled: !!state.run,
            onclick: () => {
              state.tab = id;
              state.selected.clear();
              state.limit = 100;
              renderTabs();
              renderList();
              renderFooter();
            },
          },
          label,
          h('span', { class: 'count' }, fmtNum(listFor(id).length))
        )
      )
    );
  }

  function checkbox(on, mixed) {
    return h('span', { class: `check${on ? ' on' : mixed ? ' mixed' : ''}` }, icon(ICONS.check, 14));
  }

  function renderList() {
    if (!listEl) return;
    const items = filtered();
    const ids = items.map((u) => u.id);
    const nSel = ids.filter((id) => state.selected.has(id)).length;
    const all = items.length > 0 && nSel === items.length;

    selectBarEl.replaceChildren(
      h(
        'span',
        {
          class: 'selall',
          role: 'checkbox',
          'aria-checked': all ? 'true' : nSel ? 'mixed' : 'false',
          tabindex: '0',
          onclick: () => {
            if (state.run) return;
            if (all) ids.forEach((id) => state.selected.delete(id));
            else ids.forEach((id) => state.selected.add(id));
            renderList();
            renderFooter();
          },
        },
        checkbox(all, nSel > 0),
        T.selectAll
      ),
      h('span', { class: 'grow' }),
      nSel ? `${fmtNum(nSel)} / ${fmtNum(items.length)}` : fmtNum(items.length)
    );

    if (!items.length) {
      const msg = state.query ? T.empty.search : T.empty[state.tab];
      listEl.replaceChildren(h('div', { class: 'empty' }, msg));
      return;
    }

    const rows = items.slice(0, state.limit).map((u) => userRow(u));
    const rest = items.length - state.limit;
    if (rest > 0) {
      rows.push(
        h(
          'div',
          { class: 'more' },
          h(
            'button',
            {
              class: 'btn',
              onclick: () => {
                state.limit += 200;
                renderList();
              },
            },
            T.showMore(fmtNum(Math.min(rest, 200)))
          )
        )
      );
    }
    const scroll = listEl.scrollTop;
    listEl.replaceChildren(...rows);
    listEl.scrollTop = scroll;
  }

  function userRow(u) {
    const sel = state.selected.has(u.id);
    const wl = state.whitelist.has(u.id);
    return h(
      'div',
      {
        class: `row${sel ? ' sel' : ''}`,
        onclick: () => {
          if (state.run) return;
          sel ? state.selected.delete(u.id) : state.selected.add(u.id);
          renderList();
          renderFooter();
        },
      },
      checkbox(sel),
      h('img', { class: 'avatar', src: u.pic || null, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer', onerror: (e) => (e.target.style.visibility = 'hidden') }),
      h(
        'div',
        { class: 'grow' },
        h(
          'a',
          {
            class: 'uname',
            href: `https://www.instagram.com/${u.username}/`,
            target: '_blank',
            rel: 'noopener',
            onclick: (e) => e.stopPropagation(),
          },
          u.username
        ),
        u.fullName ? h('div', { class: 'fname' }, u.fullName) : null,
        u.isPrivate || u.isVerified
          ? h(
              'div',
              { class: 'badges' },
              u.isVerified ? h('span', { class: 'badge v' }, icon(ICONS.check, 11), T.verified) : null,
              u.isPrivate ? h('span', { class: 'badge' }, icon(ICONS.lock, 11), T.private) : null
            )
          : null
      ),
      h(
        'button',
        {
          class: `star${wl ? ' on' : ''}`,
          title: wl ? T.unprotect : T.protect,
          'aria-label': wl ? T.unprotect : T.protect,
          disabled: !!state.run,
          onclick: (e) => {
            e.stopPropagation();
            wl ? state.whitelist.delete(u.id) : state.whitelist.add(u.id);
            state.selected.delete(u.id);
            saveWhitelist();
            renderTabs();
            renderList();
            renderFooter();
          },
        },
        icon(ICONS.star, 18)
      )
    );
  }

  function selectedUsers() {
    const visible = new Map(listFor(state.tab).map((u) => [u.id, u]));
    return [...state.selected].map((id) => visible.get(id)).filter(Boolean);
  }

  function renderFooter() {
    if (state.view !== 'results') return;
    const st = state.status;
    const statusEl = h('div', { class: `status ${st ? st.tone : ''}` });
    if (st) {
      statusEl.append(st.text);
      if (st.progress !== null) {
        statusEl.append(h('div', { class: 'progress' }, h('div', { style: `width:${(st.progress * 100).toFixed(1)}%` })));
      }
    } else if (state.scannedAt) {
      statusEl.append(T.lastScan(state.scannedAt.toLocaleTimeString(LANG, { hour: '2-digit', minute: '2-digit' })));
    }

    let action = null;
    if (state.run) {
      action = h(
        'button',
        {
          class: 'btn',
          disabled: state.run.stopped,
          onclick: () => {
            state.run.stopped = true;
            renderFooter();
          },
        },
        state.run.stopped ? T.stopping : T.stop
      );
    } else {
      const n = selectedUsers().length;
      if (state.tab === 'notBack') {
        action = h('button', { class: 'btn danger', disabled: !n, onclick: () => confirmRun('unfollow') }, T.unfollowBtn(fmtNum(n)));
      } else if (state.tab === 'fans') {
        action = h('button', { class: 'btn danger', disabled: !n, onclick: () => confirmRun('remove') }, T.removeBtn(fmtNum(n)));
      } else {
        action = h(
          'button',
          {
            class: 'btn',
            disabled: !n,
            onclick: () => {
              selectedUsers().forEach((u) => state.whitelist.delete(u.id));
              state.selected.clear();
              saveWhitelist();
              renderTabs();
              renderList();
              renderFooter();
            },
          },
          T.unwhitelistBtn(fmtNum(n))
        );
      }
    }
    footerEl.replaceChildren(statusEl, action);
  }

  // ---------------------------------------------------------------------------
  // Modales
  // ---------------------------------------------------------------------------
  function showModal(...children) {
    closeModal();
    modalEl = h(
      'div',
      { class: 'modal-wrap', onclick: (e) => e.target === modalEl && closeModal() },
      h('div', { class: 'modal', role: 'alertdialog' }, ...children)
    );
    panel.append(modalEl);
    modalEl.querySelector('button.primary, button.danger, input')?.focus();
  }

  function closeModal() {
    modalEl?.remove();
    modalEl = null;
  }

  function estimate(n) {
    const per = settings.delay * 1000 * 1.25 + 800;
    const pauses = Math.floor(Math.max(0, n - 1) / Math.max(1, settings.batch));
    return n * per + pauses * settings.pause * 60000;
  }

  function confirmRun(type) {
    const users = selectedUsers();
    if (!users.length) return;
    const n = users.length;
    showModal(
      h('h2', null, type === 'unfollow' ? T.confirmUnfollowTitle(n) : T.confirmRemoveTitle(n)),
      h('p', null, type === 'unfollow' ? T.confirmUnfollowText : T.confirmRemoveText),
      h('p', null, T.confirmEta(fmtTime(estimate(n)))),
      h(
        'div',
        { class: 'actions' },
        h('button', { class: 'btn', onclick: closeModal }, T.cancel),
        h(
          'button',
          {
            class: 'btn danger',
            onclick: () => {
              closeModal();
              runQueue(type, users);
            },
          },
          T.confirm
        )
      )
    );
  }

  function setLanguage(lang) {
    if (lang === LANG) return;
    LANG = lang;
    T = STRINGS[lang];
    store.set('lang', lang);
    render();
  }

  function openSettings(draft) {
    const fields = [
      ['delay', T.sDelay, 2, 120],
      ['batch', T.sBatch, 1, 100],
      ['pause', T.sPause, 0, 120],
      ['cooldown', T.sCooldown, 1, 240],
    ];
    const inputs = {};
    const values = draft || settings;
    const readDraft = () => Object.fromEntries(fields.map(([key]) => [key, inputs[key].value]));
    const langButton = (code, label) =>
      h(
        'button',
        {
          class: LANG === code ? 'active' : '',
          'aria-pressed': LANG === code ? 'true' : 'false',
          onclick: () => {
            const current = readDraft();
            setLanguage(code);
            openSettings(current); // reabrir en el nuevo idioma conservando lo escrito
          },
        },
        label
      );

    showModal(
      h('h2', null, T.settingsTitle),
      h('div', { class: 'field' }, h('label', null, T.sLang), h('div', { class: 'segmented', role: 'group' }, langButton('es', 'Español'), langButton('en', 'English'))),
      h('div', { class: 'divider' }),
      h('p', null, T.settingsHint),
      ...fields.map(([key, label, min, max]) => {
        inputs[key] = h('input', { type: 'number', min: String(min), max: String(max), step: '1', value: String(values[key]), id: `s-${key}` });
        return h('div', { class: 'field' }, h('label', { for: `s-${key}` }, label), inputs[key]);
      }),
      h(
        'div',
        { class: 'actions' },
        h(
          'button',
          {
            class: 'btn ghost',
            onclick: () => {
              for (const [key] of fields) inputs[key].value = String(DEFAULT_SETTINGS[key]);
            },
          },
          T.reset
        ),
        h('span', { class: 'grow' }),
        h('button', { class: 'btn', onclick: closeModal }, T.cancel),
        h(
          'button',
          {
            class: 'btn primary',
            onclick: () => {
              for (const [key, , min, max] of fields) {
                const v = Math.round(Number(inputs[key].value));
                settings[key] = Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : DEFAULT_SETTINGS[key];
              }
              store.set('settings', settings);
              closeModal();
            },
          },
          T.save
        )
      )
    );
  }


  // ---------------------------------------------------------------------------
  // Acciones
  // ---------------------------------------------------------------------------
  async function startScan() {
    if (state.run) return;
    if (!viewerId) {
      alert(T.notLogged);
      return;
    }
    const ctl = { cancelled: false, following: 0, followers: 0, waitLeft: 0 };
    state.scan = ctl;
    state.view = 'scanning';
    state.status = null;
    render();

    try {
      state.viewer = await getViewer(viewerId);
      renderHeader();
      updateScan();
      const following = await fetchList('following', viewerId, ctl, (n, left) => {
        ctl.following = n;
        ctl.waitLeft = left;
        updateScan();
      });
      const followers = await fetchList('followers', viewerId, ctl, (n, left) => {
        ctl.followers = n;
        ctl.waitLeft = left;
        updateScan();
      });
      state.following = following;
      state.followers = followers;
      state.scannedAt = new Date();
      state.done.clear();
      state.selected.clear();
      state.query = '';
      state.limit = 100;
      state.view = 'results';
    } catch (e) {
      console.warn(`[${APP}]`, e);
      state.view = state.scannedAt ? 'results' : 'start';
      if (e.kind === 'auth') alert(T.stoppedAuth);
      else if (e.kind !== 'cancel') alert(T.scanError);
    } finally {
      state.scan = null;
      scanEls = null;
      render();
    }
  }

  async function runQueue(type, users) {
    const run = { stopped: false };
    state.run = run;
    const n = users.length;
    let ok = 0;
    let fail = 0;
    let limits = 0;
    let reason = null;
    const verb = type === 'unfollow' ? T.verbUnfollow : T.verbRemove;
    renderHeader();
    renderTabs();
    renderList();

    for (let i = 0; i < n && !run.stopped; i++) {
      const u = users[i];
      setStatus(T.working(verb, u.username, i + 1, n), 'info', i / n);
      const r = await friendshipAction(type, u.id);

      if (r.status === 'limit') {
        limits++;
        console.warn(`[${APP}] rate limit`, r.detail);
        if (limits >= 3) {
          reason = 'limit';
          break;
        }
        const resumed = await wait(settings.cooldown * 60000, () => run.stopped, (left) =>
          setStatus(T.pauseLimit(fmtTime(left)), 'warn', i / n)
        );
        if (!resumed) break;
        i--; // reintentar la misma cuenta
        continue;
      }
      if (r.status === 'auth') {
        reason = 'auth';
        break;
      }

      limits = 0;
      if (r.status === 'ok') {
        ok++;
        state.done.add(u.id);
        state.selected.delete(u.id);
        if (type === 'unfollow') state.following.delete(u.id);
        else state.followers.delete(u.id);
        renderTabs();
        renderList();
      } else {
        fail++;
        console.warn(`[${APP}] @${u.username}:`, r.detail);
      }

      if (i === n - 1 || run.stopped) break;
      const longPause = settings.pause > 0 && ok > 0 && r.status === 'ok' && ok % settings.batch === 0;
      const ms = longPause ? settings.pause * 60000 : rand(settings.delay * 1000, settings.delay * 1500);
      await wait(ms, () => run.stopped, (left) => {
        if (longPause) setStatus(T.pauseSafety(fmtTime(left)), 'info', (i + 1) / n);
      });
    }

    state.run = null;
    renderHeader();
    renderTabs();
    renderList();
    if (reason === 'limit') setStatus(T.stoppedLimit, 'error');
    else if (reason === 'auth') setStatus(T.stoppedAuth, 'error');
    else setStatus(T.doneSummary(fmtNum(ok), fmtNum(fail)), fail ? 'warn' : 'ok');
  }

  function rowsForExport() {
    return filtered().map((u) => ({
      username: u.username,
      full_name: u.fullName,
      url: `https://www.instagram.com/${u.username}/`,
      private: u.isPrivate,
      verified: u.isVerified,
    }));
  }

  function exportCsv() {
    const rows = rowsForExport();
    if (!rows.length) return;
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const header = Object.keys(rows[0]);
    const csv = [header.join(','), ...rows.map((r) => header.map((k) => esc(r[k])).join(','))].join('\n');
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const a = h('a', {
      href: URL.createObjectURL(blob),
      download: `${NS}-${state.tab}-${new Date().toISOString().slice(0, 10)}.csv`,
    });
    shadow.append(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 1000);
  }

  async function copyUsernames() {
    const text = rowsForExport()
      .map((r) => r.username)
      .join('\n');
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = h('textarea', { style: 'position:fixed;opacity:0' });
      ta.value = text;
      shadow.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast(T.copied);
  }

  // ---------------------------------------------------------------------------
  window[`__${NS}`] = { open, close, version: VERSION };
  open();
  console.log(`%c${APP} v${VERSION}`, 'color:#0095f6;font-weight:700', '— ventana abierta / window opened');
})();
