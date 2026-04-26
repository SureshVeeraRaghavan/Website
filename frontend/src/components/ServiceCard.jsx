import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ServiceCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative bg-white border border-gray-100 p-8 transition-all duration-300 hover:shadow-2xl hover:border-[#10B981]/40 hover:-translate-y-1 cursor-pointer"
      data-testid={`service-card-${index}`}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="w-12 h-12 bg-[#F0FDF4] flex items-center justify-center transition-all group-hover:bg-[#047857] group-hover:scale-110">
          <Icon className="w-5 h-5 text-[#047857] group-hover:text-white transition-colors" strokeWidth={2} />
        </div>
        <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-[#047857] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
      </div>
      <h3 className="font-display text-xl font-semibold text-gray-900 mb-3 leading-tight">
        {title}
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#047857] group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
};

export default ServiceCard;
