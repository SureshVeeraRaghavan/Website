import { Sparkles, MapPin, Mail, Phone, Linkedin, Twitter, Facebook } from "lucide-react";

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
};

const Footer = () => {
  return (
    <footer className="bg-[#0B1A14] text-gray-300" data-testid="main-footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-[#10B981] flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display font-bold text-white tracking-tight">
                  MannIT Innovations
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#10B981] font-semibold">
                  One Stop IT Shop
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              AI consulting, custom hardware, enterprise servers and end-to-end
              IT solutions for ambitious Indian businesses.
            </p>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-white/5 hover:bg-[#10B981] flex items-center justify-center transition-colors"
                  data-testid={`footer-social-${i}`}
                  aria-label="Social link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#10B981] mb-4">
              Quick Links
            </div>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "About", id: "about" },
                { label: "Services", id: "services" },
                { label: "Products", id: "products" },
                { label: "Why Us", id: "why-us" },
                { label: "Contact", id: "contact" },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    className="text-gray-400 hover:text-white transition-colors"
                    data-testid={`footer-link-${l.id}`}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#10B981] mb-4">
              Get in Touch
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 leading-relaxed">
                  Plot 6, Medavakkam Main Road, Madipakkam, Chennai – 600091
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                <a
                  href="mailto:hello@mannitinnovations.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  hello@mannitinnovations.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                <a
                  href="tel:+919000000000"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  +91 90000 00000
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-xs text-gray-500">
            © {new Date().getFullYear()} MannIT Innovations Private Limited. All rights reserved.
          </div>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
