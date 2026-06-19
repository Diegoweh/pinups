import type { Dict } from "@/i18n/dictionaries";

const shots = ["g1", "g2", "g3", "g4", "g5", "g6"];

export default function Gallery({ t }: { t: Dict }) {
  return (
    <section className="bg-cream py-20">
      <div className="container-px">
        <p className="text-center font-script text-3xl text-pin-pink">{t.gallery.kicker}</p>
        <h2 className="text-center font-display text-4xl tracking-wide text-ink sm:text-5xl">{t.gallery.title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-ink/65">{t.gallery.subtitle}</p>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {shots.map((s, i) => (
            <div
              key={s}
              className={`overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 sm:col-span-1 sm:row-span-1" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/img/gallery/${s}.jpg`}
                alt="Pinup's"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
