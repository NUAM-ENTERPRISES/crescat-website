import { motion } from "framer-motion";

const SectionHeading = ({ label, title, subtitle, centered = true, light = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 md:mb-20 ${centered ? "text-center" : ""}`}
    >
      {label && (
        <div className={`flex items-center gap-4 mb-5 ${centered ? "justify-center" : ""}`}>
          {!centered && <div className="gold-line-left" />}
          <p className="section-label">{label}</p>
          {centered && <div className="gold-line" />}
        </div>
      )}
      <h2
        className={`text-4xl md:text-5xl lg:text-6xl mb-5 leading-[1.1] tracking-tight ${
          light ? "text-white" : "text-[#1A2E2A]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg md:text-xl max-w-2xl leading-relaxed font-light ${
            centered ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-[#5C6B66]"}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
