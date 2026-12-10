import { motion } from "framer-motion";
import { siteContent } from "../../data/siteContent";

const HireTagline = () => {
  const { company } = siteContent;

  return (
    <section className="relative py-12 sm:py-16 md:py-20 bg-white overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] overflow-hidden">
        <span className="font-['Montserrat'] text-[clamp(3rem,20vw,12rem)] font-extrabold uppercase text-[#111111] whitespace-nowrap">
          CRESCAT
        </span>
      </div>
      <div className="container-custom relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center px-1"
        >
          <div className="red-bar mx-auto mb-6 sm:mb-8" />
          <p className="font-['Montserrat'] text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#111111] leading-snug">
            {company.hireTagline}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HireTagline;