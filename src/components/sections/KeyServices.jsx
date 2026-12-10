import { motion } from "framer-motion";
import SectionHeader from "../common/SectionHeader";
import Reveal, { RevealItem } from "../common/Reveal";
import MotionLink from "../common/MotionLink";
import { siteContent } from "../../data/siteContent";

const KeyServices = ({ showViewAll = false, limit }) => {
  const { keyServices, keyServicesIntro } = siteContent;
  const items = limit ? keyServices.slice(0, limit) : keyServices;

  return (
    <section className="section-padding surface-muted relative overflow-hidden">
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#E4271F]/5 blur-3xl pointer-events-none" />
      <div className="container-custom relative">
        <SectionHeader eyebrow="What we deliver" title="Key Services" subtitle={keyServicesIntro} />

        <Reveal stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((service, idx) => (
            <RevealItem key={service.title}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="group pro-card flex gap-4 items-start h-full bg-white"
              >
                <motion.div
                  className="shrink-0 w-10 h-10 bg-[#0A0A0A] text-white flex items-center justify-center text-xs font-bold font-mono group-hover:bg-[#E4271F] transition-colors duration-300"
                  whileHover={{ scale: 1.08 }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </motion.div>
                <div>
                  <h3 className="font-['Montserrat'] text-[0.8125rem] font-bold uppercase mb-2 text-[#111111] tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[var(--crescat-gray)] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </Reveal>

        {showViewAll && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10 sm:mt-14 flex justify-center px-1"
          >
            <MotionLink to="/services" className="btn-outline-red max-w-sm sm:max-w-none w-full sm:w-auto">
              View All Services
            </MotionLink>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default KeyServices;