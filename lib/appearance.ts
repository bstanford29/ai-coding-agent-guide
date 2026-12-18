// The first frame should use the setting the reader chose, even offline.
export const initTheme =
  "try { if(localStorage.getItem('field-guide-theme') === 'night') document.documentElement.dataset.theme='night' } catch {}";
