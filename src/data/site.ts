// Todo el contenido editable del sitio vive aquí.
export const site = {
  name: "Estudio Zimapanio",
  tagline: "Juegos con propósito",
  description:
    "Estudio mexicano de videojuegos. Hacemos juegos que entretienen de verdad y dejan al jugador mejor de como lo encontraron.",
  // Deja vacío ("") lo que aún no exista: el sitio oculta el botón o muestra "Próximamente".
  email: "", // p. ej. "hola@zimapanio.com"
  playStoreUrl: "", // URL de Quiz Generals en Google Play cuando esté publicada
  social: {
    // youtube: "https://youtube.com/@...",
    // instagram: "https://instagram.com/...",
    // github: "https://github.com/...",
  } as Record<string, string>,
};

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Quiz Generals", href: "/quiz-generals" },
  { label: "Escuelas", href: "/#escuelas" },
  { label: "Contacto", href: "/#contacto" },
];

export const quizGenerals = {
  name: "Quiz Generals",
  summary:
    "Estrategia en tiempo real donde tu conocimiento es tu mejor arma. Levanta tu fortaleza, comanda tus ejércitos y demuestra lo que sabes.",
  facts: [
    { title: "Sin anuncios", text: "Cero publicidad. Jugar es jugar." },
    { title: "Base gratuita", text: "Inglés, Matemáticas e Historia de México desde el primer día." },
    { title: "Compras únicas", text: "Sin suscripciones: pagas una vez por el contenido que quieres." },
    { title: "Para jugar en grupo", text: "Comparte partidas con códigos, sin crear cuentas ni servidores." },
  ],
  subjectsFree: ["Inglés", "Matemáticas", "Historia de México"],
  subjectsMore: ["Inglés II y III", "Más materias por área", "Paquete cosmético"],
};
