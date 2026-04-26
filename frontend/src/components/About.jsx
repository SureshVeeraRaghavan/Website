import { motion } from "framer-motion";
import { Target, Users, Award } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#F8FAF9]"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 relative"
        >
          <img
            src="https://images.pexels.com/photos/36765718/pexels-photo-36765718.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="About MannIT"
            className="w-full aspect-[4/5] object-cover"
            data-testid="about-image"
          />
          <div className="absolute -bottom-5 -right-5 hidden sm:block bg-white border border-gray-100 p-5 shadow-xl max-w-[240px]">
            <div className="text-xs uppercase tracking-[0.2em] text-[#047857] font-semibold">
              Headquartered in
            </div>
            <div className="text-base font-display font-semibold text-gray-900 mt-1">
              Madipakkam, Chennai
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="text-sm uppercase tracking-[0.2em] font-semibold text-[#047857] mb-4">
            About MannIT Innovations
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
            We engineer the AI&#8209;ready infrastructure
            <span className="text-[#047857]"> modern enterprises</span> need.
          </h2>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-gray-600">
            MannIT Innovations Private Limited is a trusted technology partner
            delivering AI consulting, custom AI hardware, enterprise servers
            and end-to-end IT solutions. We blend strategy, hardware and
            services so businesses can adopt AI confidently — without the
            integration headaches.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "Mission",
                text: "Make enterprise AI accessible, reliable and ROI-driven.",
              },
              {
                icon: Users,
                title: "Approach",
                text: "Consulting + hardware + 24×7 support, under one roof.",
              },
              {
                icon: Award,
                title: "Outcome",
                text: "Deployments that actually go live — and stay live.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border-l-2 border-[#10B981] pl-4"
                data-testid={`about-pillar-${i}`}
              >
                <item.icon className="w-5 h-5 text-[#047857] mb-3" />
                <div className="font-display font-semibold text-gray-900 mb-1">
                  {item.title}
                </div>
                <div className="text-sm text-gray-600 leading-relaxed">
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
