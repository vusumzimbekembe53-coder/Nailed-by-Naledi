import { useEffect, useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#finishes", id: "finishes", label: "3D Finishes" },
  { href: "#services", id: "services", label: "Services" },
  { href: "#aftercare", id: "aftercare", label: "Aftercare" },
  { href: "#studio", id: "studio", label: "Studio" },
];

export default function Navbar({ onBookClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("finishes");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollPosition = window.scrollY + 140;
      let current = "finishes";

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = link.id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick?.();
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "border-espresso/15 bg-cream/95 shadow-sm backdrop-blur-lg"
          : "border-espresso/10 bg-cream/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2 font-serif text-2xl font-semibold tracking-wide text-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-rose"
        >
          <Sparkles className="h-5 w-5 text-rose transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          <span>Nailed by Naledi</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-medium md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose ${
                  isActive
                    ? "text-espresso"
                    : "text-espresso/75 hover:text-rose"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-rose transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex">
          <button
            type="button"
            onClick={onBookClick}
            className="rounded-full bg-espresso px-5 py-2.5 text-sm font-medium text-cream transition duration-200 hover:-translate-y-0.5 hover:bg-rose active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            Book Now
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-full border border-espresso/15 bg-white/70 p-2.5 text-espresso transition hover:border-rose hover:text-rose focus:outline-none focus-visible:ring-2 focus-visible:ring-rose md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-espresso/10 bg-cream/98 px-6 pb-6 pt-4 backdrop-blur-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blush text-espresso"
                      : "text-espresso/80 hover:bg-blush/60 hover:text-rose"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleMobileBook}
            className="mt-4 w-full rounded-full bg-espresso px-5 py-3 text-sm font-medium text-cream transition hover:bg-rose"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}