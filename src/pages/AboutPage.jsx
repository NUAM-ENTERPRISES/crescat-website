import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "../components/common/MotionLink";
import CountUp from "../components/common/CountUp";
import { siteContent } from "../data/siteContent";
import { easePremium, fadeUp, staggerContainer } from "../utils/motion";

const TEAM_IMAGE =
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1600";

const stripLabel = (text) => text.replace(/^[^:]+:\s*/, "");

const AboutPage = () => {
  const reduce = useReducedMotion();
  const { aboutPage, stats } = siteContent;
  const { industryDetails } = aboutPage;
  const [active, setActive] = useState(0);
  const industry = industryDetails[active];
  const headline = aboutPage.tagline.split(" ");

  return (
    <div className="bg-white text-[#111111]">
      <section className="overflow-hidden bg-[#111111] pt-[7.5rem] text-white sm:pt-[8.25rem]">
        <div className="container-custom grid items-end gap-10 pb-12 pt-8 lg:grid-cols-12 lg:pb-16">
          <div className="lg:col-span-7">
            <motion.nav
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easePremium }}
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/50"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRightIcon className="h-3 w-3" aria-hidden />
              <span className="text-white">About Us</span>
            </motion.nav>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: easePremium }}
              className="inline-flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#E10600]"
            >
              <motion.span
                className="inline-block h-px w-8 origin-left bg-[#E10600]"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, ease: easePremium }}
              />
              About Us
            </motion.p>
            <h1 className="mt-4 max-w-3xl text-[clamp(2.2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
              {headline.map((word, index) => (
                <span key={`${word}-${index}`} className="mr-[0.24em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.7, delay: 0.12 + index * 0.04, ease: easePremium }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: easePremium }}
            className="max-w-md text-sm leading-relaxed text-white/65 lg:col-span-5 lg:justify-self-end"
          >
            A Kochi desk licensed by the Ministry of External Affairs, placing people into work abroad.
          </motion.p>
        </div>
        <motion.div
          className="relative h-52 overflow-hidden sm:h-72"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.img
            src={TEAM_IMAGE}
            alt="Crescat Consulting team"
            className="h-full w-full object-cover"
            initial={reduce ? false : { scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.3, ease: easePremium }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-1 bg-[#E10600]" />
        </motion.div>
      </section>

      <section className="bg-white">
        <div className="container-custom grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-4"
          >
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">Kochi, India</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">Who we are</h2>
            <div className="red-bar mt-5" />
          </motion.div>
          <motion.div
            variants={staggerContainer(0.12, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6 text-base leading-[1.8] text-[#5A5A5A] lg:col-span-8"
          >
            <motion.p variants={fadeUp}>{aboutPage.intro1}</motion.p>
            <motion.p variants={fadeUp} className="border-l-2 border-[#E10600] pl-5 text-[#111111]">
              {aboutPage.intro2}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col gap-3 pt-2 sm:flex-row">
              <MotionLink to="/services" className="btn-red btn-shine gap-2">
                Discover Service
                <ArrowRightIcon className="h-4 w-4" />
              </MotionLink>
              <MotionLink to="/contact" className="btn-outline-red">
                Get In Touch
              </MotionLink>
            </motion.div>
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
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: easePremium }}
                className={`px-6 py-8 transition-colors duration-300 hover:bg-white sm:px-10 sm:py-10 ${
                  index % 2 === 0 ? "max-lg:border-r max-lg:border-[#E6E6E6]" : ""
                } ${index < 2 ? "max-lg:border-b max-lg:border-[#E6E6E6]" : ""} ${
                  index > 0 ? "lg:border-l lg:border-[#E6E6E6]" : ""
                }`}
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

      <section className="bg-[#F3F3F3]">
        <div className="container-custom py-16 md:py-24">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10 max-w-xl"
          >
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">Sectors we support</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">Industries we serve</h2>
            <p className="mt-3 text-sm text-[#5A5A5A]">Choose a sector to read how we staff it.</p>
          </motion.div>

          <motion.ul
            variants={staggerContainer(0.05, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          >
            {industryDetails.map((item, index) => {
              const selected = index === active;
              return (
                <motion.li key={item.id} variants={fadeUp}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={selected}
                    className={`group w-full bg-white text-left transition-shadow duration-300 ${
                      selected ? "shadow-[0_16px_40px_rgba(17,17,17,0.12)]" : "hover:shadow-[0_10px_24px_rgba(17,17,17,0.08)]"
                    }`}
                  >
                    <span className="relative block overflow-hidden">
                      <img
                        src={item.image}
                        alt=""
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span
                        className={`absolute top-0 left-0 h-1 transition-all duration-300 ${
                          selected ? "w-full bg-[#E10600]" : "w-0 bg-[#E10600] group-hover:w-full"
                        }`}
                      />
                    </span>
                    <span className="flex items-start gap-2 px-3 py-3 sm:px-4">
                      <span className={`text-[0.65rem] font-bold ${selected ? "text-[#E10600]" : "text-[#8A8A8A]"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-extrabold leading-snug text-[#111111]">{item.title}</span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>

          <AnimatePresence mode="wait">
            <motion.article
              key={industry.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: easePremium }}
              className="mt-6 grid overflow-hidden bg-white lg:grid-cols-12"
            >
              <div className="relative lg:col-span-4">
                <img src={industry.image} alt={industry.title} className="h-52 w-full object-cover lg:h-full" />
              </div>
              <div className="border-t-4 border-[#E10600] p-6 sm:p-8 lg:col-span-8 lg:border-t-0 lg:border-l-4">
                <p className="text-xs font-bold tracking-[0.18em] text-[#E10600]">
                  {String(active + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">{industry.title}</h3>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#E10600]">Industry overview</p>
                    <p className="mt-2 text-sm leading-[1.75] text-[#5A5A5A]">{stripLabel(industry.overview)}</p>
                  </div>
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#E10600]">Recruitment needs</p>
                    <p className="mt-2 text-sm leading-[1.75] text-[#5A5A5A]">{stripLabel(industry.recruitmentNeeds)}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 max-w-4xl text-base leading-[1.8] text-[#5A5A5A]"
          >
            {aboutPage.industriesClosing}
          </motion.p>
        </div>
      </section>

      <section className="bg-[#E10600] text-white">
        <div className="container-custom flex flex-col items-start justify-between gap-8 py-14 sm:py-16 md:flex-row md:items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-white/80">Ready to hire?</p>
            <h2 className="mt-3 max-w-xl text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-white">
              Let&apos;s grow your business
            </h2>
          </motion.div>
          <MotionLink
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-white hover:text-[#E10600]"
          >
            Let&apos;s Talk
            <ArrowRightIcon className="h-4 w-4" />
          </MotionLink>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
