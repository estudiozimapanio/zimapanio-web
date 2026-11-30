// Construye URLs respetando el "base" de GitHub Pages (p. ej. /mi-repo/).
export const url = (path = "/") => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return `${base}${path.startsWith("/") ? path : "/" + path}` || "/";
};
