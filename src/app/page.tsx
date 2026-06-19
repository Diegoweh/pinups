import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/dictionaries";

// La raíz redirige al idioma por defecto (español).
export default function RootIndex() {
  redirect(`/${defaultLocale}`);
}
