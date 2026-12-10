import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import PageMasthead, { RedClose } from "../components/common/PageMasthead";
import MotionLink from "../components/common/MotionLink";
import { siteContent } from "../data/siteContent";
import { easePremium } from "../utils/motion";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easePremium } },
};

const EmployersPage = () => {
  const { employersPage } = siteContent;
  const { benefits, hiringProcess } = employersPage;
  const [active, setActive] = useState(0);
  const step = hiringProcess.steps[active];

  return (
    <div className="bg-white">
      <PageMasthead
        crumb="Employers"
        eyebrow={employersPage.heroEyebrow}
        title={employersPage.heroTitle}
        image="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1600"
        imageAlt="Employers partnering with Crescat Consulting"
        titleClassName="text-[clamp(1.55rem,3.2vw,2.7rem)]"
      />

      <section className="bg-white">
        <div className="container-custom grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-4"
          >
            <p className="section-eyebrow mb-4">For employers</p>
            <h2 className="font-['Montserrat'] text-2xl font-extrabold uppercase leading-tight tracking-wide text-[#0A0A0A] md:text-3xl">
              A hiring partner abroad
            </h2>
            <div className="red-bar mt-6" />
            <div className="mt-8">
              <MotionLink to="/contact" className="btn-red btn-shine gap-2">
                Partner With Us
                <ArrowRightIcon className="h-4 w-4" />
              </MotionLink>
            </div>
          </motion.div>
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6 text-base leading-[1.8] text-[var(--crescat-gray)] lg:col-span-8"
          >
            <p>{employersPage.intro1}</p>
            <p className="border-t border-[var(--crescat-border)] pt-6">{employersPage.intro2}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[var(--crescat-surface)]">
        <div className="container-custom py-16 md:py-24">
          <div className="mb-10 max-w-xl md:mb-14">
            <p className="section-eyebrow mb-4">Why partner with Crescat</p>
            <h2 className="section-title">Employer Advantages</h2>
            <div className="red-bar mt-6" />
          </div>
          <ol className="grid border border-[var(--crescat-border)] bg-white md:grid-cols-2">
            {benefits.map((item, index) => {
              const lastRowStart = benefits.length - (benefits.length % 2 === 0 ? 2 : 1);
              const isLast = index === benefits.length - 1;
              return (
                <li
                  key={item.title}
                  className={`border-b border-[var(--crescat-border)] bg-white p-6 transition-colors hover:bg-[var(--crescat-surface)] md:p-8 ${
                    index % 2 === 0 && !isLast ? "md:border-r" : ""
                  } ${isLast ? "border-b-0" : ""} ${index >= lastRowStart ? "md:border-b-0" : ""}`}
                >
                  <p className="font-['Montserrat'] text-xs font-bold text-[#E4271F]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-['Montserrat'] text-sm font-bold uppercase tracking-[0.06em] text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--crescat-gray)]">{item.description}</p>
                </li>
              );
            })}
          </ol>
          <p className="mt-10 max-w-4xl border-t border-[var(--crescat-border)] pt-8 text-base leading-[1.8] text-[var(--crescat-gray)]">
            {employersPage.closing}
          </p>
        </div>
      </section>

      <section className="bg-[#0A0A0A] text-white">
        <div className="container-custom py-16 md:py-24">
          <div className="mb-10 max-w-xl md:mb-14">
            <p className="section-eyebrow section-eyebrow-light mb-4">{hiringProcess.eyebrow}</p>
            <h2 className="section-title section-title-light">{hiringProcess.title}</h2>
            <div className="red-bar mt-6" />
          </div>

          <div className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {hiringProcess.steps.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={selected}
                  className={`shrink-0 border px-3.5 py-2 font-['Montserrat'] text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    selected
                      ? "border-[#E4271F] bg-[#E4271F] text-white"
                      : "border-white/15 text-white/70"
                  }`}
                >
                  {item.number} {item.title}
                </button>
              );
            })}
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="hidden lg:col-span-5 lg:block">
              <ul className="border-t border-white/10">
                {hiringProcess.steps.map((item, index) => {
                  const selected = index === active;
                  return (
                    <li key={item.number} className="border-b border-white/10">
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        aria-pressed={selected}
                        className={`flex w-full items-baseline gap-4 py-3.5 text-left transition-colors ${
                          selected ? "text-white" : "text-white/45 hover:text-white/80"
                        }`}
                      >
                        <span
                          className={`w-8 shrink-0 font-['Montserrat'] text-xs font-bold ${
                            selected ? "text-[#E4271F]" : "text-white/30"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span className="font-['Montserrat'] text-sm font-bold uppercase tracking-[0.05em]">
                          {item.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-7 lg:sticky lg:top-36">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: easePremium }}
                  className="border border-white/10 bg-white/[0.03] p-6 sm:p-8"
                >
                  <p className="font-['Montserrat'] text-xs font-bold tracking-[0.22em] text-[#ff6b63]">
                    {step.number}
                  </p>
                  <h3 className="mt-3 font-['Montserrat'] text-2xl font-extrabold uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {step.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="border-t border-white/10 pt-4 text-sm leading-[1.8] text-white/75 first:border-t-0 first:pt-0"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <RedClose />
    </div>
  );
};

export default EmployersPage;
