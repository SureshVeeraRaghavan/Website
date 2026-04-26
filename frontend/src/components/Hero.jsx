import { motion } from "framer-motion";
import { ArrowRight, Cpu, Shield, Server } from "lucide-react";

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
};

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden bg-white"
      data-testid="hero-section"
    >
      {/* Subtle green grid background */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#10B981]/15 via-[#047857]/5 to-transparent blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 bg-[#F0FDF4] border border-[#10B981]/30 px-3 py-1.5 mb-6">
            <span className="w-2 h-2 bg-[#10B981] animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#047857]">
              Enterprise AI &amp; IT Infrastructure
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-[1.05]">
            Your One&nbsp;Stop
            <br />
            <span className="relative inline-block">
              <span className="text-[#047857]">IT &amp; AI</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="10"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,5 Q50,0 100,5 T200,5"
                  stroke="#10B981"
                  strokeWidth="3"
                  fill="none"
                />
              </svg>
            </span>{" "}
            Partner.
          </h1>

          <p className="mt-7 text-base sm:text-lg leading-relaxed text-gray-600 max-w-xl">
            From AI consulting and custom AI Boxes to enterprise servers, CCTV
            and biometric devices — MannIT Innovations powers ambitious
            businesses with end&#8209;to&#8209;end technology that just works.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollTo("contact")}
              className="group inline-flex items-center justify-center gap-2 bg-[#047857] text-white px-8 py-4 text-base font-semibold transition-all hover:bg-[#065F46] hover:-translate-y-1 shadow-[0_4px_14px_0_rgba(4,120,87,0.39)]"
              data-testid="hero-cta-primary"
            >
              Get a Free Consultation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="inline-flex items-center justify-center bg-white text-[#047857] px-8 py-4 text-base font-semibold border border-[#047857]/20 transition-all hover:bg-[#F0FDF4]"
              data-testid="hero-cta-secondary"
            >
              Explore Services
            </button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 max-w-md">
            {[
              { icon: Cpu, label: "AI Solutions" },
              { icon: Server, label: "Enterprise Servers" },
              { icon: Shield, label: "Security & CCTV" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <item.icon className="w-5 h-5 text-[#047857]" />
                <span className="text-xs font-medium text-gray-600">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#10B981]/20 to-[#047857]/10 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1551135049-8a33b5883817?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzR8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMG1lZXRpbmclMjBjb25zdWx0aW5nfGVufDB8fHx8MTc3NzE5MzMyNXww&ixlib=rb-4.1.0&q=85"
              alt="Enterprise consulting"
              className="relative w-full aspect-[4/5] object-cover grayscale-[15%]"
              data-testid="hero-image"
            />
            <div className="absolute -bottom-6 -left-6 bg-white border border-gray-100 shadow-xl p-5 max-w-[220px] float-slow">
              <div className="text-3xl font-display font-bold text-[#047857]">
                500+
              </div>
              <div className="text-xs text-gray-600 mt-1 leading-snug">
                Enterprise deployments across India
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-[#047857] text-white p-4 max-w-[180px]">
              <div className="text-xs uppercase tracking-[0.18em] font-semibold opacity-80">
                Since
              </div>
              <div className="text-2xl font-display font-bold mt-0.5">
                2010
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
