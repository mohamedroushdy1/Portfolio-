/* ============================================================
   localStorage helpers (safe against private mode / blocked storage)
   Exposes: safeGet, safeSet
   ============================================================ */

function safeGet(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (e) {}
}
