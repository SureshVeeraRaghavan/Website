import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Products", id: "products" },
  { label: "Why Us", id: "why-us" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 280);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-gray-100 shadow-sm"
          : "bg-white/60 backdrop-blur-md border-b border-transparent"
      }`}
      data-testid="main-navbar"
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <button
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-2 group"
          data-testid="nav-logo"
        >
          <div className="w-9 h-9 bg-[#047857] flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" strokeWidth={2.5} />
          </div>
          <div className="text-left leading-tight">
            <div className="font-display font-bold text-[15px] text-gray-900 tracking-tight">
              MannIT
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#047857] font-semibold">
              Innovations
            </div>
          </div>
        </button>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="text-sm font-medium text-gray-700 hover:text-[#047857] transition-colors relative group"
              data-testid={`nav-link-${l.id}`}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#047857] group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollTo("contact")}
          className="hidden lg:inline-flex items-center justify-center bg-[#047857] text-white px-5 py-2.5 text-sm font-semibold transition-all hover:bg-[#065F46] hover:-translate-y-0.5 shadow-[0_4px_14px_0_rgba(4,120,87,0.39)]"
          data-testid="nav-cta-consultation"
        >
          Free Consultation
        </button>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-gray-900 p-2"
          data-testid="nav-mobile-toggle"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            data-testid="nav-mobile-menu"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <button
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  className="text-left text-base font-medium text-gray-800 hover:text-[#047857] py-2"
                  data-testid={`nav-mobile-link-${l.id}`}
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("contact")}
                className="mt-2 inline-flex items-center justify-center bg-[#047857] text-white px-5 py-3 text-sm font-semibold"
                data-testid="nav-mobile-cta"
              >
                Free Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
