import type { Locale } from "@/data/menu";
import type { Dict } from "@/i18n/dictionaries";
import { SITE } from "@/data/site";

export default function Footer({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <footer className="bg-black py-12 text-white/80">
      <div className="container-px grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-display text-3xl tracking-widest text-white">PINUP&apos;S</p>
          <p className="mt-2 text-sm text-white/60">{t.footer.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">{t.location.title}</p>
          <p className="mt-2">
            {SITE.address.street}, {SITE.address.area}
            <br />
            {SITE.address.city}
          </p>
          <p className="mt-1">{SITE.phoneDisplay}</p>
          <p className="mt-1">{SITE.hours[lang]}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Social</p>
          <div className="mt-2 flex flex-col gap-1">
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-pin-gold">
              Instagram {SITE.social.instagramHandle}
            </a>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-pin-gold">
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="container-px mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}
        </p>
        <p>
          {t.footer.privacy} ·{" "}
          <span className="text-white/30">Proyecta Igniting Marketing</span>
        </p>
      </div>
    </footer>
  );
}
