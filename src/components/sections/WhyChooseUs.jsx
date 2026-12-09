import { motion } from "framer-motion";
import SectionHeader from "../common/SectionHeader";
import { siteContent } from "../../data/siteContent";

const WhyChooseUs = () => {
  const { company } = siteContent;

  return (
    <section className="section-padding bg-[#0A0A0A] text-white relative overflow-hidden">
      <motion.div
        className="absolute -left-20 top-1/4 w-72 h-72 rounded-full bg-[#E4271F]/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="hero-grain absolute inset-0 opacity-10" />

      <div className="container-custom relative max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Your partner abroad"
          title="Why Choose Us"
          light
          centered
          animateTitle
          className="[&_.section-subtitle]:hidden"
        />
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-white/78 text-base md:text-lg leading-relaxed text-center -mt-6"
        >
          {company.whyChoose}
        </motion.p>
      </div>
    </section>
  );
};

export default WhyChooseUs;