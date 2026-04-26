import { motion } from "framer-motion";
import {
  BrainCircuit,
  GraduationCap,
  Headphones,
  Boxes,
  Server,
  Laptop,
  Mouse,
  Printer,
  Camera,
} from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    icon: BrainCircuit,
    title: "AI Consulting",
    description:
      "Strategy, roadmap and use-case discovery. We help you identify where AI delivers measurable ROI.",
  },
  {
    icon: GraduationCap,
    title: "AI Training",
    description:
      "Hands-on workshops and corporate training programs covering LLMs, MLOps and applied AI.",
  },
  {
    icon: Headphones,
    title: "AI Services & Support",
    description:
      "24×7 managed AI services — model deployment, monitoring, retraining and optimization.",
  },
  {
    icon: Boxes,
    title: "AI Boxes",
    description:
      "Custom-built AI hardware appliances tuned for inference, edge AI and on-prem LLM workloads.",
  },
  {
    icon: Server,
    title: "High-end Servers",
    description:
      "Norma-class enterprise servers with rack design, deployment and lifecycle management.",
  },
  {
    icon: Laptop,
    title: "Desktops & Laptops",
    description:
      "Business-grade desktops and laptops from leading OEMs with bulk procurement and warranty.",
  },
  {
    icon: Mouse,
    title: "Computer Accessories",
    description:
      "Keyboards, mice, monitors, networking gear and peripherals — sourced and supported.",
  },
  {
    icon: Printer,
    title: "Printers — Sales & Service",
    description:
      "Laser, inkjet and multifunction printers with AMC, cartridges and on-site servicing.",
  },
  {
    icon: Camera,
    title: "CCTV & Biometric",
    description:
      "Surveillance cameras, NVR/DVR systems and biometric access control — installed and managed.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-white"
      data-testid="services-section"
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
            What We Do
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
            Nine focused services. One accountable partner.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed">
            From AI strategy to printer servicing — everything your business
            needs to run, scale and innovate, delivered by a single team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" data-testid="services-grid">
          {services.map((service, idx) => (
            <ServiceCard key={idx} index={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
