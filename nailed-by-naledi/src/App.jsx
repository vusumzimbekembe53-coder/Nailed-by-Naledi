import { useState } from "react";
import { MapPin, Clock, Sparkles } from "lucide-react";
import { FINISH_PRESETS } from "./data/studioData";
import Navbar from "./components/Navbar";
import NailCanvas3D from "./components/NailCanvas3D";
import ServiceMenu from "./components/ServiceMenu";
import BookingModal from "./components/BookingModal";

const AFTERCARE_TIPS = [
  {
    title: "Daily Cuticle Oil",
    text: "Apply oil morning and night to keep your BIAB or gel flexible and prevent lifting.",
  },
  {
    title: "Gloves for Chores",
    text: "Wear gloves when washing dishes or using harsh cleaning products to preserve gloss.",
  },
  {
    title: "Never Peel or Bite",
    text: "Book a gentle soak-off or infill every 2–3 weeks to protect your natural nail plate.",
  },
];

export default function App() {
  const [activeFinish, setActiveFinish] = useState(FINISH_PRESETS[0]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const openBooking = (service = null) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-cream text-espresso">
      <Navbar onBookClick={() => openBooking()} />

      {/* Hero + Interactive 3D Finish Showcase */}
      <section
        id="finishes"
        className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-12 lg:grid-cols-2 lg:pt-20"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-blush px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-rose">
            <Sparkles className="h-3.5 w-3.5" />
            Johannesburg Nail Studio
          </span>

          <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.08] text-espresso sm:text-6xl">
            Sculpted sets, <br />
            <span className="italic text-rose">timeless</span> gloss.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-espresso/75">
            Bespoke BIAB overlays, soft-gel extensions, and custom nail art crafted
            for long-lasting wear. Drag the 3D swatches to preview our signature finishes.
          </p>

          {/* 3D Finish Selector */}
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-espresso/60">
              Preview Finish
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {FINISH_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setActiveFinish(preset)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                    activeFinish.id === preset.id
                      ? "border-espresso bg-espresso text-cream"
                      : "border-espresso/15 bg-white/70 text-espresso hover:border-rose"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-espresso/20"
                    style={{ backgroundColor: preset.color }}
                  />
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => openBooking()}
              className="rounded-full bg-espresso px-7 py-3.5 text-sm font-medium text-cream transition hover:bg-rose"
            >
              Book Appointment
            </button>
            <a
              href="#services"
              className="rounded-full border border-espresso/20 px-7 py-3.5 text-sm font-medium text-espresso transition hover:border-rose hover:text-rose"
            >
              View Menu
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-espresso/10 bg-gradient-to-br from-blush/80 via-cream to-white p-4 shadow-sm">
          <div className="pointer-events-none absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-espresso/70 backdrop-blur">
            Drag to rotate 3D swatches
          </div>
          <NailCanvas3D activeFinish={activeFinish} />
        </div>
      </section>

      {/* Services */}
      <ServiceMenu onSelectService={(service) => openBooking(service)} />

      {/* Aftercare Strip */}
      <section id="aftercare" className="bg-blush/50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose">
            Studio Care
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
            Keep your set fresh for 3+ weeks
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {AFTERCARE_TIPS.map((tip, idx) => (
              <div
                key={tip.title}
                className="rounded-2xl border border-espresso/10 bg-cream p-6"
              >
                <span className="font-serif text-2xl font-semibold text-rose">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-espresso">
                  {tip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso/75">
                  {tip.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Studio Details */}
      <footer id="studio" className="border-t border-espresso/10 bg-espresso text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-3">
          <div>
            <p className="font-serif text-2xl font-semibold">Nailed by Naledi</p>
            <p className="mt-2 text-sm text-cream/70">
              Private luxury nail studio specializing in BIAB, Gel-X, and bespoke art.
            </p>
          </div>

          <div className="space-y-2 text-sm text-cream/80">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-rose" />
              Johannesburg, South Africa
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-rose" />
              Tue – Sat: 09:00 – 17:30
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
           <a
  href="https://instagram.com/nailedbynaledi"
  target="_blank"
  rel="noreferrer"
  className="inline-flex items-center gap-2 text-sm text-cream/80 transition hover:text-rose"
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
  @nailedbynaledi
</a>
            <button
              onClick={() => openBooking()}
              className="rounded-full bg-rose px-5 py-2 text-xs font-semibold uppercase tracking-wider text-cream transition hover:bg-cream hover:text-espresso"
            >
              Reserve a Seat
            </button>
          </div>
        </div>
      </footer>

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
}