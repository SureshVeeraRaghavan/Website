import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "MannIT delivered our AI inference appliance and rack infrastructure on time and under budget. Their post-deployment support has been exceptional — issues are resolved before we notice them.",
    name: "Priya Ramesh",
    role: "CTO",
    company: "Aether Logistics",
  },
  {
    quote:
      "From CCTV to biometric attendance to laptop procurement, we treat MannIT as our extended IT team. One vendor, zero finger-pointing — that's the magic.",
    name: "Karthik S.",
    role: "Operations Head",
    company: "Vellore Manufacturing Co.",
  },
  {
    quote:
      "Their AI consulting helped us identify three high-ROI use cases in 30 days. Six months in, we've already automated invoice processing and cut turnaround by 60%.",
    name: "Anjali Mehta",
    role: "VP Strategy",
    company: "FinEdge Capital",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 bg-[#F8FAF9]"
      data-testid="testimonials-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="text-sm uppercase tracking-[0.2em] font-semibold text-[#047857] mb-4">
            Testimonials
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
            Trusted by teams who measure outcomes.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" data-testid="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white border border-gray-100 p-8 flex flex-col h-full hover:shadow-xl hover:border-[#10B981]/30 transition-all"
              data-testid={`testimonial-${i}`}
            >
              <Quote className="w-7 h-7 text-[#10B981] mb-5" strokeWidth={1.5} />
              <blockquote className="text-base text-gray-700 leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-gray-100">
                <div className="font-display font-semibold text-gray-900">
                  {t.name}
                </div>
                <div className="text-sm text-gray-500 mt-0.5">
                  {t.role} · {t.company}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
