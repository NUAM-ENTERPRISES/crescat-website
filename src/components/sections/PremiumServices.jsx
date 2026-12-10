import { motion } from "framer-motion";
import SectionHeader from "../common/SectionHeader";
import { siteContent } from "../../data/siteContent";
import { easePremium } from "../../utils/motion";

const PremiumServices = () => {
  const { premiumServices } = siteContent;

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#F7F7F7] to-transparent pointer-events-none hidden md:block" />

      <div className="container-custom relative">
        <SectionHeader
          eyebrow={premiumServices.eyebrow}
          title={premiumServices.title}
          subtitle="End-to-end recruitment, migration, training, and flexible staffing for employers across India, the Middle East, and Europe."
        />

        <div className="space-y-12 sm:space-y-16 md:space-y-24">
          {premiumServices.items.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, ease: easePremium }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-center ${
                  reversed ? "lg:[direction:rtl]" : ""
                }`}
              >
                <div className={`relative ${reversed ? "lg:[direction:ltr]" : ""}`}>
                  <span className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 font-['Montserrat'] text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#E4271F]/10 leading-none select-none pointer-events-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    className="relative overflow-hidden border border-[var(--crescat-border)] shadow-[var(--shadow-card)]"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#E4271F] z-10" />
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full aspect-[16/10] object-cover"
                    />
                  </motion.div>
                </div>

                <div className={reversed ? "lg:[direction:ltr]" : ""}>
                  <p className="section-eyebrow mb-2 sm:mb-3">{premiumServices.eyebrow}</p>
                  <h3 className="font-['Montserrat'] text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-wide text-[#111111] mb-4 sm:mb-5 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[var(--crescat-gray)] leading-relaxed text-sm sm:text-base">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PremiumServices;