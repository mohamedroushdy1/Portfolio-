/* ============================================================
   Application state
   Exposes: currentLang, currentTheme, currentFilter, activeScreenByProject
   ============================================================ */

let currentLang = safeGet('codra-lang', 'ar') === 'en' ? 'en' : 'ar';
let currentTheme = getPreferredTheme();
let currentFilter = 'all';

const activeScreenByProject = { kitchenkeys: 0, rivo: 0, mizan: 0, ishraq: 0, foodaware: 0 };
