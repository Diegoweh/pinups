import type { ReactNode } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { SITE } from "@/data/site";

// Tipografías de marca (06_ASSETS/Tipografías).
const display = localFont({
  src: "./fonts/BebasNeue-Regular.ttf",
  variable: "--font-display",
  display: "swap",
});
const script = localFont({
  src: "./fonts/RushenCurvy-Regular.ttf",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "Pinup's Fun & Grill | Mazatlán",
    template: "%s | Pinup's Fun & Grill",
  },
  description:
    "Burgers de top sirloin, mariscos frescos, cócteles y música en vivo en la Zona Dorada de Mazatlán. Pide a domicilio por WhatsApp.",
};

// El root provee <html>/<body> (requerido por Next). El idioma exacto se ajusta
// por ruta en [lang]/layout con <HtmlLang/>.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${script.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
