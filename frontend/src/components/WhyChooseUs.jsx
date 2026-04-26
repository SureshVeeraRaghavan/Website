import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  Wrench,
  Sparkles,
  Building2,
  HeartHandshake,
} from "lucide-react";

const items = [
  {
    icon: Sparkles,
    title: "AI-First Expertise",
    text: "Deep experience deploying LLMs, computer vision and edge AI for Indian enterprises.",
  },
  {
    icon: Building2,
    title: "Single Accountable Partner",
    text: "Strategy, hardware, software and support — one PO, one team, one SLA.",
  },
  {
    icon: Clock,
    title: "24×7 Support",
    text: "On-call engineers, proactive monitoring and guaranteed response times.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade Security",
    text: "Hardened deployments, biometric access and full surveillance integrations.",
  },
  {
    icon: Wrench,
    title: "On-Site Service",
    text: "Pan-India field engineers for installation, AMC and emergency repairs.",
  },
  {
    icon: HeartHandshake,
    title: "Trusted Since 2010",
    text: "500+ deployments across SMBs, enterprises and government institutions.",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="why-us"
      className="relative py-24 sm:py-32 bg-white"
      data-testid="why-us-section"
    >
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-12 mb-16 items-end"
        >
          <div className="lg:col-span-7">
            <div className="text-sm uppercase tracking-[0.2em] font-semibold text-[#047857] mb-4">
              Why Choose MannIT
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
              Built differently. Trusted by enterprises that can't afford downtime.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              We don't just sell hardware or run AI projects — we own the
              outcome. From the first consulting call to year-five AMC, our
              team stays accountable.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-100 border border-gray-100" data-testid="why-us-grid">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-white p-8 lg:p-10 group hover:bg-[#F0FDF4] transition-colors duration-300"
              data-testid={`why-us-item-${i}`}
            >
              <item.icon className="w-7 h-7 text-[#047857] mb-5" strokeWidth={1.8} />
              <h3 className="font-display text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
        >
          {[
            { num: "500+", label: "Deployments" },
            { num: "15+", label: "Years in IT" },
            { num: "24×7", label: "Support" },
            { num: "98%", label: "Client Retention" },
          ].map((s, i) => (
            <div key={i} data-testid={`stat-${i}`}>
              <div className="font-display text-4xl lg:text-5xl font-bold text-[#047857]">
                {s.num}
              </div>
              <div className="text-xs uppercase tracking-[0.18em] font-semibold text-gray-500 mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
