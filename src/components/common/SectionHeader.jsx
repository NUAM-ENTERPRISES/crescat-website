import { motion } from "framer-motion";
import AnimatedWords from "./AnimatedText";
import { easePremium, lineDraw } from "../../utils/motion";

const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
  className = "",
  animateTitle = true,
}) => {
  const longTitle = title.length > 40;

  return (
    <header
      className={`mb-8 sm:mb-12 md:mb-16 ${centered ? "text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: easePremium }}
          className={`section-eyebrow mb-3 sm:mb-4 ${light ? "section-eyebrow-light" : ""}`}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.div
        variants={lineDraw}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className={`red-bar mb-4 sm:mb-6 origin-left ${centered ? "mx-auto origin-center" : ""}`}
      />
      {animateTitle && !longTitle ? (
        <AnimatedWords
          as="h2"
          text={title}
          delay={0.05}
          stagger={0.03}
          className={`section-title mb-4 sm:mb-5 block ${light ? "section-title-light" : ""} ${
            centered ? "mx-auto" : ""
          }`}
        />
      ) : (
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: easePremium }}
          className={`section-title mb-4 sm:mb-5 ${light ? "section-title-light" : ""} ${
            longTitle ? "normal-case !text-[clamp(1.25rem,4vw,2rem)] leading-snug" : ""
          }`}
        >
          {title}
        </motion.h2>
      )}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.1, ease: easePremium }}
          className={`section-subtitle px-0.5 ${light ? "section-subtitle-light" : ""} ${
            centered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </header>
  );
};

export default SectionHeader;