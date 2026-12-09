import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import SectionHeader from "../common/SectionHeader";
import MotionLink from "../common/MotionLink";
import Reveal, { RevealItem } from "../common/Reveal";
import { siteContent } from "../../data/siteContent";
import { easePremium } from "../../utils/motion";

const About = () => {
  const { aboutPage } = siteContent;
  const [openId, setOpenId] = useState(aboutPage.industryDetails[0]?.id ?? null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <>
      {/* Intro */}
      <section className="section-padding bg-white overflow-x-clip">
        <div className="container-custom grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: easePremium }}
            className="relative order-2 lg:order-1 w-full min-w-0 max-lg:mx-auto max-lg:max-w-md"
          >
            <div className="absolute -inset-2 sm:-inset-3 border border-[#E4271F]/15 pointer-events-none" />
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80"
              alt="Crescat Consulting team"
              className="w-full aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3] object-cover shadow-[var(--shadow-card)]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: easePremium }}
            className="order-1 lg:order-2 space-y-4 sm:space-y-6 min-w-0"
          >
            <SectionHeader
              eyebrow="About Us"
              title={aboutPage.tagline}
              centered={false}
              animateTitle={false}
              className="!mb-0 sm:!mb-2 [&_.red-bar]:mx-0 [&_.section-title]:normal-case [&_.section-title]:text-[clamp(1.35rem,5.5vw,2.25rem)] [&_.section-title]:leading-snug [&_.section-title]:tracking-tight"
            />
            <p className="text-[var(--crescat-gray)] leading-relaxed text-[0.9375rem] sm:text-base md:text-lg">
              {aboutPage.intro1}
            </p>
            <p className="text-[var(--crescat-gray)] leading-relaxed text-[0.9375rem] sm:text-base">
              {aboutPage.intro2}
            </p>
            <MotionLink to="/services" className="btn-red btn-shine">
              Discover Service
            </MotionLink>
          </motion.div>
        </div>
      </section>

      {/* Industries We Serve — detailed */}
      <section className="section-padding surface-muted relative overflow-x-clip">
        <div className="container-custom relative min-w-0">
          <SectionHeader
            eyebrow="Sectors we support"
            title="Industries We Serve"
            subtitle="Industry overview and recruitment needs across the sectors where Crescat places talent abroad."
            className="mb-6 sm:mb-12 md:mb-16 [&_.section-subtitle]:px-0 sm:[&_.section-subtitle]:px-2"
          />

          <Reveal stagger className="space-y-3 sm:space-y-4">
            {aboutPage.industryDetails.map((industry, index) => {
              const isOpen = openId === industry.id;
              return (
                <RevealItem key={industry.id}>
                  <article
                    className={`bg-white border overflow-hidden shadow-sm transition-shadow min-w-0 ${
                      isOpen
                        ? "border-[#E4271F]/35 shadow-md ring-1 ring-[#E4271F]/10"
                        : "border-[var(--crescat-border)] hover:shadow-md"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(industry.id)}
                      className="w-full flex items-start sm:items-center justify-between gap-2 sm:gap-4 p-4 sm:p-5 md:p-6 text-left group min-h-[3.5rem] touch-manipulation active:bg-[var(--crescat-surface)]"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 flex-1 pr-1">
                        <span className="shrink-0 font-mono text-[0.6875rem] sm:text-xs font-bold text-[#E4271F] pt-0.5 sm:pt-0">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-['Montserrat'] text-[0.8125rem] sm:text-sm md:text-base font-bold uppercase sm:tracking-wide text-[#0A0A0A] group-hover:text-[#E4271F] transition-colors leading-snug break-words [overflow-wrap:anywhere]">
                          {industry.title}
                        </h3>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="shrink-0 w-11 h-11 sm:w-10 sm:h-10 border border-[var(--crescat-border)] flex items-center justify-center self-center group-hover:border-[#E4271F]/40 bg-white"
                        aria-hidden
                      >
                        <ChevronDownIcon className="w-5 h-5 text-[#0A0A0A]" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: easePremium }}
                          className="overflow-hidden"
                        >
                          <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 px-4 pb-4 sm:px-5 sm:pb-5 md:px-6 md:pb-6 pt-0 border-t border-[var(--crescat-border)]">
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.35 }}
                              className="lg:col-span-5 overflow-hidden min-w-0"
                            >
                              <img
                                src={industry.image}
                                alt={industry.title}
                                className="w-full aspect-[16/10] sm:aspect-[3/2] lg:aspect-auto lg:min-h-[12rem] lg:h-full object-cover"
                              />
                            </motion.div>
                            <div className="lg:col-span-7 space-y-4 sm:space-y-5 min-w-0">
                              <div>
                                <p className="text-[0.6875rem] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#E4271F] mb-1.5 sm:mb-2">
                                  Industry Overview
                                </p>
                                <p className="text-[0.9375rem] sm:text-sm text-[var(--crescat-gray)] leading-relaxed">
                                  {industry.overview.replace(/^Industry Overview:\s*/i, "")}
                                </p>
                              </div>
                              <div>
                                <p className="text-[0.6875rem] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#E4271F] mb-1.5 sm:mb-2">
                                  Recruitment Needs
                                </p>
                                <p className="text-[0.9375rem] sm:text-sm text-[var(--crescat-gray)] leading-relaxed">
                                  {industry.recruitmentNeeds.replace(/^Recruitment Needs:\s*/i, "")}
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </RevealItem>
              );
            })}
          </Reveal>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: easePremium }}
            className="mt-8 sm:mt-12 md:mt-16 p-4 sm:p-6 md:p-8 bg-white border-l-4 border-[#E4271F] text-[var(--crescat-gray)] leading-relaxed text-[0.9375rem] sm:text-sm md:text-base shadow-sm"
          >
            {aboutPage.industriesClosing}
          </motion.p>
        </div>
      </section>
    </>
  );
};

export default About;