import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "../common/MotionLink";

const BG_URL =
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&q=80";

const CTABanner = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0 -top-[10%] -bottom-[10%]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BG_URL})` }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-br from-[#E4271F]/92 via-[#c41f18]/88 to-[#0A0A0A]/85" />
      <div className="hero-grain absolute inset-0 opacity-20" />

      <motion.div
        className="relative container-custom text-center max-w-2xl mx-auto px-1"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-eyebrow section-eyebrow-light mb-4">Ready to hire?</p>
        <h2 className="font-['Montserrat'] text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold uppercase text-white mb-8 sm:mb-10 leading-tight px-1">
          Let&apos;s Grow your Business
        </h2>
        <MotionLink
          to="/contact"
          className="items-center gap-2 bg-white text-[#E4271F] font-['Montserrat'] font-bold text-xs uppercase tracking-[0.2em] px-8 sm:px-10 py-4 hover:bg-[#0A0A0A] hover:text-white transition-colors shadow-xl max-w-sm sm:max-w-none mx-auto"
        >
          Let&apos;s Talk
          <ArrowRightIcon className="w-4 h-4" />
        </MotionLink>
      </motion.div>
    </section>
  );
};

export default CTABanner;