import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "../components/common/MotionLink";
import { siteContent } from "../data/siteContent";
import { easePremium } from "../utils/motion";

const heroSrc = (width) => `${siteContent.company.heroImage}&w=${width}`;

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easePremium } },
};

const Home = () => {
  const { company, stats, industries, keyServices, keyServicesIntro } = siteContent;
  const [activeIndustry, setActiveIndustry] = useState(0);
  const industry = industries[activeIndustry];
  const titleWords = company.heroTitle.trim().split(/\s+/);
  const heroLead = titleWords[0];
  const heroRest = titleWords.slice(1).join(" ");

  return (
    <div className="bg-white">
      <section id="home" className="relative bg-[#0A0A0A] text-white">
        <div className="absolute inset-0 lg:hidden" aria-hidden>
          <img
            src={heroSrc(1280)}
            alt=""
            className="h-full w-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/45" />
        </div>

        <div className="relative grid lg:grid-cols-2">
          <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-10 pt-28 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14 lg:pt-32 xl:px-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easePremium }}
              className="mb-6 inline-flex w-fit items-center gap-2.5 border border-white/20 bg-white/[0.06] px-3.5 py-2 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E4271F] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E4271F]" />
              </span>
              <span className="font-['Montserrat'] text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/90">
                {company.badge}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: easePremium }}
              className="section-eyebrow section-eyebrow-light mb-5"
            >
              Overseas recruitment
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: easePremium }}
              className="font-['Montserrat'] font-extrabold uppercase text-white"
            >
              <span className="block text-[clamp(3.5rem,8.6vw,7.25rem)] leading-[0.86] tracking-[-0.035em]">
                {heroLead}
              </span>
              {heroRest && (
                <span className="mt-4 block max-w-xl text-[clamp(0.95rem,1.7vw,1.35rem)] font-semibold tracking-[0.26em] text-white/78">
                  {heroRest}
                </span>
              )}
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.28, ease: easePremium }}
              className="red-bar mt-6 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: easePremium }}
              className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-white/72 sm:text-base"
            >
              {company.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: easePremium }}
              className="mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row"
            >
              <MotionLink to="/services" className="btn-red btn-shine gap-2">
                Discover Service
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </MotionLink>
              <MotionLink to="/contact" className="btn-ghost-light">
                Get In Touch
              </MotionLink>
            </motion.div>
          </div>

          <div className="relative hidden min-h-[100svh] lg:block">
            <motion.img
              src={heroSrc(1920)}
              srcSet={`${heroSrc(960)} 960w, ${heroSrc(1400)} 1400w, ${heroSrc(1920)} 1920w`}
              sizes="50vw"
              alt={company.heroImageAlt}
              fetchPriority="high"
              decoding="async"
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: easePremium }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/25 to-transparent" />
            <div className="absolute inset-y-0 left-0 w-px bg-[#E4271F]" aria-hidden />
            <div className="hero-grain absolute inset-0 opacity-30" aria-hidden />
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10 bg-[#0A0A0A]">
          <div className="h-[3px] bg-[#E4271F]" />
          <dl className="container-custom grid grid-cols-2 lg:grid-cols-4">
            {stats.map((item, index) => (
              <div
                key={item.label}
                className={`px-1 py-7 text-center sm:px-4 sm:py-9 ${
                  index % 2 === 0 ? "border-white/10 max-lg:border-r" : ""
                } ${index < 2 ? "max-lg:border-b border-white/10" : ""} ${
                  index > 0 ? "lg:border-l lg:border-white/10" : ""
                }`}
              >
                <dt className="font-['Montserrat'] text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-none text-white">
                  {item.value}
                </dt>
                <dd className="mt-2 font-['Montserrat'] text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/55 sm:text-xs">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden" aria-hidden>
          <span className="select-none whitespace-nowrap font-['Montserrat'] text-[22vw] font-extrabold uppercase leading-none text-[#0A0A0A]/[0.035]">
            CRESCAT
          </span>
        </div>
        <div className="container-custom relative grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-5"
          >
            <p className="section-eyebrow mb-5">Kochi, India</p>
            <h2 className="font-['Montserrat'] text-[clamp(1.7rem,3vw,2.7rem)] font-extrabold uppercase leading-[1.15] tracking-[0.02em] text-[#0A0A0A]">
              {company.hireTagline}
            </h2>
            <div className="red-bar mt-8" />
          </motion.div>
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6 text-base leading-[1.8] text-[var(--crescat-gray)] md:text-[1.05rem] lg:col-span-7"
          >
            <p>{company.heroParagraph1}</p>
            <p className="border-t border-[var(--crescat-border)] pt-6">{company.heroParagraph2}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#0A0A0A] text-white">
        <div className="container-custom py-20 md:py-28">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10 max-w-xl md:mb-14"
          >
            <p className="section-eyebrow section-eyebrow-light mb-4">Industries</p>
            <h2 className="section-title section-title-light">Industries We Serve</h2>
            <div className="red-bar mt-6" />
          </motion.div>

          <div className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {industries.map((item, index) => {
              const selected = index === activeIndustry;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndustry(index)}
                  aria-pressed={selected}
                  className={`shrink-0 border px-3.5 py-2 font-['Montserrat'] text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    selected
                      ? "border-[#E4271F] bg-[#E4271F] text-white"
                      : "border-white/15 bg-transparent text-white/70"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="hidden lg:col-span-4 lg:block">
              <ul className="border-t border-white/10">
                {industries.map((item, index) => {
                  const selected = index === activeIndustry;
                  return (
                    <li key={item.id} className="border-b border-white/10">
                      <button
                        type="button"
                        onClick={() => setActiveIndustry(index)}
                        aria-pressed={selected}
                        className={`flex w-full items-baseline gap-4 py-4 text-left transition-colors ${
                          selected ? "text-white" : "text-white/45 hover:text-white/80"
                        }`}
                      >
                        <span
                          className={`w-8 shrink-0 font-['Montserrat'] text-xs font-bold ${
                            selected ? "text-[#E4271F]" : "text-white/30"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-['Montserrat'] text-sm font-bold uppercase tracking-[0.06em]">
                          {item.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-8">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={industry.id}
                    src={industry.image}
                    alt={industry.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: easePremium }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <p className="font-['Montserrat'] text-xs font-bold tracking-[0.22em] text-[#ff6b63]">
                    {String(activeIndustry + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-['Montserrat'] text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
                    {industry.title}
                  </h3>
                </div>
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={industry.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: easePremium }}
                  className="mt-6 max-w-3xl text-sm leading-[1.8] text-white/72 sm:text-base"
                >
                  {industry.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--crescat-surface)]">
        <div className="container-custom py-20 md:py-28">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10 grid gap-6 md:mb-14 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-5">
              <p className="section-eyebrow mb-4">What we deliver</p>
              <h2 className="section-title">Key Services</h2>
              <div className="red-bar mt-6" />
            </div>
            <p className="text-base leading-relaxed text-[var(--crescat-gray)] lg:col-span-6 lg:col-start-7">
              {keyServicesIntro}
            </p>
          </motion.div>

          <ol className="grid border border-[var(--crescat-border)] bg-white md:grid-cols-2">
            {keyServices.map((service, index) => {
              const lastRowStart =
                keyServices.length - (keyServices.length % 2 === 0 ? 2 : 1);
              const isLast = index === keyServices.length - 1;
              return (
              <li
                key={service.title}
                className={`group border-b border-[var(--crescat-border)] bg-white p-6 transition-colors hover:bg-[var(--crescat-surface)] md:p-8 ${
                  index % 2 === 0 && !isLast ? "md:border-r" : ""
                } ${isLast ? "border-b-0" : ""} ${index >= lastRowStart ? "md:border-b-0" : ""}`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="font-['Montserrat'] text-xs font-bold text-[#E4271F]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-[var(--crescat-border)] transition-colors group-hover:bg-[#E4271F]/40" />
                </div>
                <h3 className="font-['Montserrat'] text-sm font-bold uppercase tracking-[0.06em] text-[#0A0A0A]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--crescat-gray)]">
                  {service.description}
                </p>
              </li>
              );
            })}
          </ol>

          <div className="mt-10 flex sm:mt-12">
            <MotionLink to="/services" className="btn-outline-red gap-2">
              View All Services
              <ArrowRightIcon className="h-4 w-4" />
            </MotionLink>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0A0A0A] text-white">
        <div className="hero-grain pointer-events-none absolute inset-0 opacity-[0.15]" aria-hidden />
        <div className="container-custom relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-5"
          >
            <p className="section-eyebrow section-eyebrow-light mb-4">Your partner abroad</p>
            <h2 className="section-title section-title-light">Why Choose Us</h2>
            <div className="red-bar mt-6" />
            <ul className="mt-10 space-y-6">
              {[
                ["01", "Across domains", "Skilled professionals for the sectors your projects demand."],
                ["02", "Global delivery", "Qualified candidates identified and placed on a global scale."],
                ["03", "Every horizon", "Workforce quality for the short, medium, and long term."],
              ].map(([index, title, text]) => (
                <li key={index} className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="font-['Montserrat'] text-xs font-bold text-[#E4271F]">{index}</span>
                  <div>
                    <p className="font-['Montserrat'] text-sm font-bold uppercase tracking-[0.08em]">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col justify-between border border-white/10 bg-white/[0.03] p-6 sm:p-10 lg:col-span-7"
          >
            <p className="text-base leading-[1.85] text-white/78 md:text-lg">{company.whyChoose}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <MotionLink to="/contact" className="btn-red btn-shine gap-2">
                Get In Touch
                <ArrowRightIcon className="h-4 w-4" />
              </MotionLink>
              <MotionLink to="/employers" className="btn-ghost-light">
                For Employers
              </MotionLink>
            </div>
          </motion.div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="container-custom grid sm:grid-cols-2">
            {["European Union", "Middle East"].map((market, index) => (
              <div
                key={market}
                className={`py-8 sm:py-10 ${index === 0 ? "sm:border-r sm:border-white/10 sm:pr-10" : "border-t border-white/10 sm:border-t-0 sm:pl-10"}`}
              >
                <p className="section-eyebrow section-eyebrow-light mb-3">Key target market</p>
                <p className="font-['Montserrat'] text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
                  {market}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#E4271F] text-white">
        <div className="container-custom grid items-end gap-8 py-16 sm:py-20 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-['Montserrat'] text-[0.68rem] font-bold uppercase tracking-[0.28em] text-white/80">
              Ready to hire?
            </p>
            <h2 className="mt-4 font-['Montserrat'] text-[clamp(2.2rem,5vw,4.25rem)] font-extrabold uppercase leading-[0.95] tracking-wide">
              Let&apos;s Grow your Business
            </h2>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <MotionLink
              to="/contact"
              className="inline-flex items-center gap-2 bg-white px-8 py-4 font-['Montserrat'] text-xs font-bold uppercase tracking-[0.2em] text-[#E4271F] transition-colors hover:bg-[#0A0A0A] hover:text-white sm:px-10"
            >
              Let&apos;s Talk
              <ArrowRightIcon className="h-4 w-4" />
            </MotionLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
