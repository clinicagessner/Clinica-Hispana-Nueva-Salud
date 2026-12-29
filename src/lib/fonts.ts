import localFont from "next/font/local";

// Fuentes alojadas en el repositorio (src/fonts, licencia SIL OFL): la compilación no
// depende de Google Fonts. Son los archivos variables del subconjunto latino que servía
// Google; next/font exige valores literales, por eso el rango Unicode se repite.
// Las fuentes provisionales ("… Fallback") están en globals.css, con las medidas que
// ponía next/font/google: las que calcula next/font/local son otras y moverían el texto
// al cargar. Sus nombres no pueden llevar números sueltos: next/font los escribe sin
// comillas y la variable dejaría de ser válida.

// Gabarito → titulares (variable --font-gabarito). Grotesca redondeada,
// moderna y amigable; le da carácter cercano a la marca.
// Un solo archivo variable, declarado peso a peso (400–900) como lo publicaba Google.
export const gabarito = localFont({
  src: [
    { path: "../fonts/gabarito-latin-variable.woff2", weight: "400", style: "normal" },
    { path: "../fonts/gabarito-latin-variable.woff2", weight: "500", style: "normal" },
    { path: "../fonts/gabarito-latin-variable.woff2", weight: "600", style: "normal" },
    { path: "../fonts/gabarito-latin-variable.woff2", weight: "700", style: "normal" },
    { path: "../fonts/gabarito-latin-variable.woff2", weight: "800", style: "normal" },
    { path: "../fonts/gabarito-latin-variable.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-gabarito",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Gabarito Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Figtree → cuerpo (variable --font-figtree). Sans limpia y muy legible.
// Fuente variable: un archivo cubre de 300 a 900.
export const figtree = localFont({
  src: "../fonts/figtree-latin-variable.woff2",
  weight: "300 900",
  style: "normal",
  variable: "--font-figtree",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Figtree Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Clase combinada para aplicar en <html>
export const fontVariables = `${gabarito.variable} ${figtree.variable}`;
