import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Identidad Pinup's (retro). Ajustar a paleta oficial del cliente cuando se confirme.
        ink: "#1a1410", // marrón muy oscuro / casi negro
        cream: "#f5ece0", // crema de fondo
        pin: {
          red: "#e2241b", // rojo Pinup's
          pink: "#ec5a8d", // rosa retro (acentos)
          gold: "#e7b84b", // dorado acento
        },
      },
      fontFamily: {
        // Bebas Neue (display) + Rushen Curvy (script) están en 06_ASSETS/Tipografías.
        // Cargar vía next/font/local cuando se integren los .ttf/.otf.
        display: ["var(--font-display)", "Bebas Neue", "Impact", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
