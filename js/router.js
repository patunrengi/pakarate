import { ROLE_MENUS } from './auth.js';

export function navigate(state, route, renderFn) {
  const allowed = (ROLE_MENUS[state.currentUser?.role] || []).map(m => m.id);
  if (state.currentUser && !allowed.includes(route)) {
    state.activeRoute = 'ringkasan';
  } else {
    state.activeRoute = route;
  }
  window.location.hash = `#/${state.activeRoute}`;
  if (typeof renderFn === 'function') renderFn();
}

export function getInitialRoute(state) {
  const hash = window.location.hash.replace('#/', '').trim();
  const allowed = (ROLE_MENUS[state.currentUser?.role] || []).map(m => m.id);
  return allowed.includes(hash) ? hash : 'ringkasan';
}