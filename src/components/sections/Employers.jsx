import { motion } from "framer-motion";
import SectionHeader from "../common/SectionHeader";
import MotionLink from "../common/MotionLink";
import Reveal, { RevealItem } from "../common/Reveal";
import { siteContent } from "../../data/siteContent";
import { easePremium } from "../../utils/motion";

const Employers = () => {
  const { employersPage } = siteContent;
  const { benefits, hiringProcess } = employersPage;

  return (
    <>
      <section className="section-padding bg-white">
        <div className="container-custom grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: easePremium }}
            className="lg:col-span-7 space-y-6"
          >
            <SectionHeader
              eyebrow={employersPage.heroEyebrow}
              title={employersPage.heroTitle}
              centered={false}
              animateTitle={false}
              className="!mb-2 [&_.red-bar]:mx-0 [&_.section-title]:text-[clamp(1.35rem,2.8vw,2rem)] [&_.section-title]:normal-case [&_.section-title]:leading-snug"
            />
            <p className="text-[var(--crescat-gray)] leading-relaxed text-base md:text-lg">
              {employersPage.intro1}
            </p>
            <p className="text-[var(--crescat-gray)] leading-relaxed">{employersPage.intro2}</p>
            <MotionLink to="/contact" className="btn-red btn-shine inline-flex">
              Partner With Us
            </MotionLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute -inset-3 border border-[#E4271F]/20" />
            <img
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=80"
              alt="Employers partnering with Crescat Consulting"
              className="w-full aspect-[16/11] sm:aspect-[4/5] object-cover shadow-[var(--shadow-card)]"
            />
          </motion.div>
        </div>
      </section>

      <section className="section-padding surface-muted">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Why partner with Crescat"
            title="Employer Advantages"
            subtitle="Recruitment support designed to reduce risk, save time, and expand your access to qualified talent abroad."
          />

          <Reveal stagger className="grid md:grid-cols-2 gap-5">
            {benefits.map((item) => (
              <RevealItem key={item.title}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="pro-card h-full bg-white"
                >
                  <h3 className="font-['Montserrat'] text-sm font-bold uppercase tracking-wide text-[#0A0A0A] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--crescat-gray)] leading-relaxed">{item.description}</p>
                </motion.article>
              </RevealItem>
            ))}
          </Reveal>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 md:p-8 bg-white border-l-4 border-[#E4271F] text-[var(--crescat-gray)] leading-relaxed text-sm md:text-base"
          >
            {employersPage.closing}
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-[#0A0A0A] text-white relative overflow-hidden">
        <div className="hero-grain absolute inset-0 opacity-10" />
        <div className="container-custom relative">
          <SectionHeader
            eyebrow={hiringProcess.eyebrow}
            title={hiringProcess.title}
            light
            subtitle="A transparent, step-by-step journey from consultation to post-placement support."
          />

          <div className="max-w-3xl mx-auto">
            {hiringProcess.steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.03, ease: easePremium }}
                className="relative pl-14 sm:pl-16 md:pl-[4.5rem] pb-10 sm:pb-12 last:pb-0"
              >
                {index < hiringProcess.steps.length - 1 && (
                  <span
                    className="absolute left-[1.15rem] sm:left-[1.35rem] md:left-[1.85rem] top-11 sm:top-12 bottom-0 w-px bg-white/15"
                    aria-hidden
                  />
                )}
                <span className="absolute left-0 top-0 w-10 h-10 sm:w-11 sm:h-11 md:w-14 md:h-14 flex items-center justify-center bg-[#E4271F] font-['Montserrat'] text-[0.65rem] sm:text-xs md:text-sm font-bold">
                  {step.number}
                </span>
                <h3 className="font-['Montserrat'] text-sm sm:text-base md:text-lg font-bold uppercase tracking-wide mb-3 sm:mb-4 pt-1 sm:pt-2 leading-snug pr-1">
                  {step.title}
                </h3>
                <ul className="space-y-3">
                  {step.bullets.map((bullet) => (
                    <li
                      key={bullet.slice(0, 40)}
                      className="text-sm text-white/75 leading-relaxed flex gap-2"
                    >
                      <span className="text-[#E4271F] shrink-0">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Employers;