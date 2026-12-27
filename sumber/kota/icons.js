const svg = d => `<svg viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`;
const car = '<path d="M6 44v-9c0-3 2-5 5-5l6-10c1-2 3-3 5-3h18c2 0 4 1 5 3l6 10c4 0 7 2 7 6v8c0 2-1 3-3 3H9c-2 0-3-1-3-3Z" fill="#e8303f"/><path d="M19 29l5-8h15l6 8Z" fill="#cdeeff"/><g fill="#233"><circle cx="18" cy="47" r="7"/><circle cx="46" cy="47" r="7"/></g><g fill="#fff"><circle cx="18" cy="47" r="3"/><circle cx="46" cy="47" r="3"/></g>';
const rocket = '<path d="M32 4c11 9 13 22 11 40H21C19 26 21 13 32 4Z" fill="#fff" stroke="#3b4a7a" stroke-width="3"/><circle cx="32" cy="24" r="6" fill="#35b4ff"/><path d="M21 30L10 50l12-5ZM43 30l11 20-12-5Z" fill="#e8303f"/><path d="M24 46h16l-8 16Z" fill="#ff9a1f"/>';
export const ICONS = {
  jump: svg('<path d="M32 4l15 17H39v11H25V21H17Z" fill="#2457c5"/><circle cx="32" cy="42" r="7" fill="#ff8c1f"/><path d="M22 60q10-16 20 0" stroke="#2457c5" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 58h10M46 58h10" stroke="#2457c5" stroke-width="4" stroke-linecap="round"/>'),
  enter: svg(car + '<path d="M32 16L23 6h6V0h6v6h6Z" fill="#2457c5"/>'),
  exit: svg('<g transform="translate(-6 8) scale(.8)">' + car + '</g><circle cx="49" cy="10" r="8" fill="#ff8c1f"/><path d="M49 20v16M49 36l-7 12M49 36l8 12M40 28h18" stroke="#2457c5" stroke-width="5" fill="none" stroke-linecap="round"/>'),
  launch: svg(rocket),
  rocket: svg(rocket),
  skip: svg('<path d="M10 12l22 20-22 20ZM32 12l22 20-22 20Z" fill="#2457c5"/><rect x="52" y="12" width="6" height="40" rx="3" fill="#2457c5"/>')
};
