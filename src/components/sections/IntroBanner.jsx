import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionHeader from "../common/SectionHeader";
import MotionLink from "../common/MotionLink";
import { siteContent } from "../../data/siteContent";

/** Secondary intro block — use on pages that need company story below the hero */
const IntroBanner = () => {
  const { company } = siteContent;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section ref={ref} className="section-padding bg-white pt-28 md:pt-36 overflow-hidden">
      <div className="container-custom grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden"
        >
          <motion.img
            style={{ y: imageY }}
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80"
            alt="Crescat recruitment team"
            className="w-full aspect-[4/3] object-cover shadow-[var(--shadow-card)]"
          />
        </motion.div>
        <div>
          <SectionHeader
            eyebrow="Crescat Consulting"
            title={company.shortName}
            subtitle={company.hireTagline}
            centered={false}
            className="mb-6 [&_.red-bar]:mx-0 [&_.section-subtitle]:mx-0"
          />
          <p className="text-[var(--crescat-gray)] leading-relaxed mb-4">{company.heroParagraph1}</p>
          <p className="text-[var(--crescat-gray)] leading-relaxed mb-8">{company.heroParagraph2}</p>
          <MotionLink to="/services" className="btn-red btn-shine">
            Discover Service
          </MotionLink>
        </div>
      </div>
    </section>
  );
};

export default IntroBanner;