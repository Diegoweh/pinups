import type { Dict } from "@/i18n/dictionaries";

function Icon({ name }: { name: string }) {
  const common = { width: 32, height: 32, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8 } as const;
  switch (name) {
    case "ambiance":
      return (<svg {...common}><path d="M12 2l2.5 5 5.5.8-4 3.9 1 5.5L12 20l-5 2.6 1-5.5-4-3.9 5.5-.8z" /></svg>);
    case "music":
      return (<svg {...common}><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>);
    case "show":
      return (<svg {...common}><path d="M5 22V12M19 22V12M3 12h18M12 2v10M8 6h8" /></svg>);
    default:
      return (<svg {...common}><path d="M3 11h18M5 11a7 7 0 0 1 14 0M7 16h10M9 20h6" /></svg>);
  }
}

export default function Pillars({ t }: { t: Dict }) {
  const items = [
    { key: "ambiance", ...t.pillars.ambiance },
    { key: "music", ...t.pillars.music },
    { key: "show", ...t.pillars.show },
    { key: "food", ...t.pillars.food },
  ];
  return (
    <section id="experiencia" className="bg-ink py-20 text-white">
      <div className="container-px">
        <h2 className="text-center font-display text-4xl tracking-wide text-pin-gold sm:text-5xl">
          {t.pillars.title}
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.key} className="rounded-2xl bg-white/5 p-6 text-center transition hover:bg-white/10">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-pin-red text-white">
                <Icon name={it.key} />
              </div>
              <h3 className="font-display text-2xl tracking-wide">{it.t}</h3>
              <p className="mt-2 text-sm text-white/70">{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
