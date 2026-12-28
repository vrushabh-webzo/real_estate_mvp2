// Photos are served by Unsplash. To use your own, return a local path here instead.
export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`
export const srcSet = (id, ratio) =>
  [480, 800, 1200, 1800].map((w) => `${img(id, w, ratio && Math.round(w / ratio))} ${w}w`).join(', ')
