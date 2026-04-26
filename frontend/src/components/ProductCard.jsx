import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ProductCard = ({ image, category, title, description, features, index, scrollToContact }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-[#10B981]/40"
      data-testid={`product-card-${index}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.18em] font-semibold text-[#047857]">
          {category}
        </div>
      </div>
      <div className="p-7">
        <h3 className="font-display text-xl font-semibold text-gray-900 mb-2">
          {title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-5">
          {description}
        </p>
        <ul className="space-y-2 mb-6">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="w-1 h-1 bg-[#047857] mt-2 flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
        <button
          onClick={scrollToContact}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:gap-2.5 transition-all"
          data-testid={`product-cta-${index}`}
        >
          Request a quote
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
