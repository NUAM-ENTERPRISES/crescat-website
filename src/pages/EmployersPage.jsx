import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "../components/common/MotionLink";
import CountUp from "../components/common/CountUp";
import { RedClose } from "../components/common/PageMasthead";
import { siteContent } from "../data/siteContent";
import { easePremium, fadeUp, staggerContainer } from "../utils/motion";

const EmployersPage = () => {
  const reduce = useReducedMotion();
  const { employersPage, stats } = siteContent;
  const { benefits, hiringProcess } = employersPage;
  const steps = hiringProcess.steps;
  const [active, setActive] = useState(0);
  const step = steps[active];
  const detailRef = useRef(null);
  const words = employersPage.heroTitle.split(" ");

  const pick = (index) => {
    setActive(index);
    requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    });
  };

  return (
    <div className="bg-white text-[#111111]">
      <section className="overflow-hidden bg-[#111111] pt-[7.5rem] text-white sm:pt-[8.25rem]">
        <div className="container-custom pb-14 pt-8 lg:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/50"
          >
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRightIcon className="h-3 w-3" aria-hidden />
            <span className="text-white">Employers</span>
          </nav>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easePremium }}
            className="inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[#E10600]"
          >
            <motion.span
              className="inline-block h-px w-8 origin-left bg-[#E10600]"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: easePremium }}
            />
            {employersPage.heroEyebrow}
          </motion.p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.1rem,4.4vw,3.7rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, delay: 0.06 + index * 0.04, ease: easePremium }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-custom grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: easePremium }}
            className="relative lg:col-span-5"
          >
            <div className="absolute -top-3 -left-3 hidden h-full w-full bg-[#E10600] sm:block" aria-hidden />
            <img
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1400"
              alt="Employers partnering with Crescat Consulting"
              className="relative aspect-[4/3] w-full object-cover"
            />
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-7"
          >
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">For employers</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">A hiring partner abroad</h2>
            <p className="mt-6 text-sm leading-[1.85] text-[#3A3A3A] sm:text-base">{employersPage.intro1}</p>
            <p className="mt-4 border-l-2 border-[#E10600] pl-4 text-sm leading-[1.85] text-[#5A5A5A] sm:text-base">
              {employersPage.intro2}
            </p>
            <div className="mt-8">
              <MotionLink to="/contact" className="btn-red btn-shine gap-2">
                Partner With Us
                <ArrowRightIcon className="h-4 w-4" />
              </MotionLink>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-[#E6E6E6] bg-[#F3F3F3]">
        <dl className="mx-auto grid max-w-[76rem] grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const numeric = /^\d/.test(item.value);
            return (
              <motion.div
                key={item.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="border-[#E6E6E6] px-6 py-8 odd:border-r lg:border-r lg:last:border-r-0"
              >
                <dt>
                  {numeric ? (
                    <CountUp value={item.value} className="font-['Manrope'] text-3xl font-extrabold text-[#E10600]" />
                  ) : (
                    <p className="font-['Manrope'] text-3xl font-extrabold text-[#E10600]">{item.value}</p>
                  )}
                </dt>
                <dd className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5A5A5A]">{item.label}</dd>
              </motion.div>
            );
          })}
        </dl>
      </section>

      <section className="bg-white">
        <div className="container-custom py-16 md:py-24">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">Why partner with Crescat</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">Employer Advantages</h2>
          </motion.div>
          <motion.ol
            variants={staggerContainer(0.06, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {benefits.map((item, index) => (
              <motion.li
                key={item.title}
                variants={fadeUp}
                whileHover={reduce ? undefined : { y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group relative overflow-hidden border border-[#E6E6E6] bg-white p-6"
              >
                <span className="absolute top-0 left-0 h-1 w-0 bg-[#E10600] transition-all duration-500 group-hover:w-full" />
                <span className="inline-flex h-9 w-9 items-center justify-center bg-[#111111] text-xs font-extrabold text-white transition-colors duration-300 group-hover:bg-[#E10600]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-base font-extrabold leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A5A5A]">{item.description}</p>
              </motion.li>
            ))}
          </motion.ol>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 max-w-4xl text-base leading-[1.8] text-[#5A5A5A]"
          >
            {employersPage.closing}
          </motion.p>
        </div>
      </section>

      <section className="bg-[#111111] text-white">
        <div className="container-custom py-16 md:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">{hiringProcess.eyebrow}</p>
              <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight text-white">{hiringProcess.title}</h2>
            </motion.div>
            <p className="font-['Manrope'] text-sm font-extrabold tracking-[0.16em] text-white/60">
              <span className="text-[#E10600]">{step.number}</span>
              <span className="mx-2 text-white/30">/</span>
              {String(steps.length).padStart(2, "0")}
            </p>
          </div>

          <div className="mt-8 h-1 w-full bg-white/10">
            <motion.div
              className="h-full bg-[#E10600]"
              initial={false}
              animate={{ width: `${((active + 1) / steps.length) * 100}%` }}
              transition={{ duration: reduce ? 0 : 0.45, ease: easePremium }}
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {steps.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => pick(index)}
                  aria-pressed={selected}
                  className={`relative px-3 py-3 text-left transition-colors duration-300 ${
                    selected ? "bg-white text-[#111111]" : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="hire-step"
                      className="absolute top-0 right-0 left-0 h-0.5 bg-[#E10600]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={`block text-[0.65rem] font-extrabold ${selected ? "text-[#E10600]" : "text-white/40"}`}>
                    {item.number}
                  </span>
                  <span className="mt-1 block text-xs font-bold leading-snug">{item.title}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              ref={detailRef}
              key={step.number}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: easePremium }}
              aria-live="polite"
              className="relative mt-4 overflow-hidden bg-white p-6 text-[#111111] sm:p-8"
            >
              <span className="pointer-events-none absolute -top-3 right-4 font-['Manrope'] text-[6rem] font-extrabold leading-none text-[#F3F3F3] sm:text-[8rem]">
                {step.number}
              </span>
              <div className="relative">
                <h3 className="max-w-xl text-2xl font-extrabold sm:text-3xl">{step.title}</h3>
                <ul className="mt-6 max-w-3xl space-y-4">
                  {step.bullets.map((bullet, index) => (
                    <motion.li
                      key={bullet}
                      initial={reduce ? false : { opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: reduce ? 0 : 0.08 + index * 0.06, ease: easePremium }}
                      className="border-l-2 border-[#E10600] pl-4 text-sm leading-[1.75] text-[#3A3A3A]"
                    >
                      {bullet}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-8 flex gap-3">
                  <button
                    type="button"
                    onClick={() => pick((active - 1 + steps.length) % steps.length)}
                    className="border border-[#E6E6E6] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] hover:border-[#E10600] hover:text-[#E10600]"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => pick((active + 1) % steps.length)}
                    className="bg-[#111111] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#E10600]"
                  >
                    Next step
                  </button>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      <RedClose />
    </div>
  );
};

export default EmployersPage;
