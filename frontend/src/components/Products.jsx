import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const products = [
  {
    image:
      "https://images.pexels.com/photos/17489152/pexels-photo-17489152.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "High-End Servers",
    title: "Norma-class Enterprise Servers",
    description:
      "Rack-mount servers engineered for AI workloads, virtualization and mission-critical databases.",
    features: [
      "Up to 4U dual-socket configurations",
      "GPU-ready chassis for AI inference",
      "On-site installation & 24×7 support",
    ],
  },
  {
    image:
      "https://images.unsplash.com/photo-1593642633279-1796119d5482?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHw0fHxsYXB0b3AlMjBjb21wdXRlciUyMHRlY2hub2xvZ3l8ZW58MHx8fHwxNzc3MTkzMzI1fDA&ixlib=rb-4.1.0&q=85",
    category: "Desktops & Laptops",
    title: "Business-Grade Workstations",
    description:
      "Premium laptops and desktops from top OEMs — configured for productivity and creative workloads.",
    features: [
      "Enterprise warranty & AMC plans",
      "Bulk procurement discounts",
      "Imaging, deployment & device lifecycle",
    ],
  },
  {
    image:
      "https://images.pexels.com/photos/29866272/pexels-photo-29866272.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    category: "CCTV & Biometric",
    title: "Surveillance & Access Control",
    description:
      "End-to-end CCTV, NVR and biometric attendance systems — site survey to commissioning.",
    features: [
      "IP & analog camera installations",
      "Face and fingerprint biometrics",
      "Cloud / on-prem video storage",
    ],
  },
];

const scrollToContact = () => {
  const el = document.getElementById("contact");
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
};

const Products = () => {
  return (
    <section
      id="products"
      className="relative py-24 sm:py-32 bg-[#F8FAF9]"
      data-testid="products-section"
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
            Products
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
            Hardware that scales with your ambition.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed">
            From data-center servers to surveillance and end-user devices —
            sourced, deployed and serviced by MannIT.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="products-grid">
          {products.map((product, idx) => (
            <ProductCard
              key={idx}
              index={idx}
              {...product}
              scrollToContact={scrollToContact}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-6 bg-white border border-gray-100 p-8"
        >
          <div>
            <div className="font-display text-xl font-semibold text-gray-900">
              Looking for printers, accessories or AI Boxes?
            </div>
            <div className="text-sm text-gray-600 mt-1">
              We supply, install and service every category listed in our services.
            </div>
          </div>
          <button
            onClick={scrollToContact}
            className="inline-flex items-center justify-center bg-[#047857] text-white px-6 py-3 text-sm font-semibold transition-all hover:bg-[#065F46] hover:-translate-y-0.5"
            data-testid="products-cta-quote"
          >
            Talk to a Specialist
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
