import type { Dict } from "@/i18n/dictionaries";

export default function HowToOrder({ t }: { t: Dict }) {
  const steps = [
    { n: 1, ...t.how.s1 },
    { n: 2, ...t.how.s2 },
    { n: 3, ...t.how.s3 },
  ];
  return (
    <section id="ordenar" className="bg-pin-red py-20 text-white">
      <div className="container-px">
        <h2 className="text-center font-display text-4xl tracking-wide sm:text-5xl">{t.how.title}</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white font-display text-3xl text-pin-red">
                {s.n}
              </div>
              <h3 className="mt-4 font-display text-2xl tracking-wide">{s.t}</h3>
              <p className="mt-2 text-sm text-white/85">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
