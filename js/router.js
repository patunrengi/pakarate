import { MENUS } from './auth.js';

export function resolveRoute(state, targetPage) {
  if (state.role === 'public') return 'home';
  const allowed = (MENUS[state.role] || []).map(m => m.id);
  return allowed.includes(targetPage) ? targetPage : 'ringkasan';
}
