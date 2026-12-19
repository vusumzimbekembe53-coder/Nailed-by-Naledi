import { useState } from "react";
import { Clock, ArrowUpRight } from "lucide-react";
import { SERVICES } from "../data/studioData";

const CATEGORIES = ["All", "Gel & BIAB", "Extensions", "Nail Art"];

export default function ServiceMenu({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose">
            Treatment Menu
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-espresso sm:text-5xl">
            Curated nail services
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-espresso text-cream"
                  : "border border-espresso/15 bg-white/60 text-espresso hover:border-rose hover:text-rose"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <article
            key={service.id}
            className="group flex flex-col justify-between rounded-2xl border border-espresso/10 bg-white/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-rose/40 hover:shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-espresso/60">
                <span className="rounded-full bg-blush px-3 py-1 text-espresso">
                  {service.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {service.duration}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-espresso">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-espresso/75">
                {service.desc}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-espresso/10 pt-4">
              <span className="text-lg font-semibold text-espresso">
                R{service.price}
              </span>
              <button
                onClick={() => onSelectService(service)}
                className="inline-flex items-center gap-1 text-sm font-medium text-rose transition group-hover:translate-x-0.5"
              >
                Book set
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}