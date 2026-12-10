import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "../components/common/MotionLink";
import { siteContent } from "../data/siteContent";
import { easePremium } from "../utils/motion";

const TEAM_IMAGE =
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1600";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easePremium } },
};

const stripLabel = (text) => text.replace(/^[^:]+:\s*/, "");

const AboutPage = () => {
  const { aboutPage, stats } = siteContent;
  const { industryDetails } = aboutPage;
  const [active, setActive] = useState(0);
  const industry = industryDetails[active];

  return (
    <div className="bg-white">
      <section className="bg-[#0A0A0A] text-white">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-end px-5 pb-12 pt-[calc(6.25rem+env(safe-area-inset-top,0px))] sm:px-8 lg:px-12 lg:pb-16 lg:pt-40 xl:px-16">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center gap-2 font-['Montserrat'] text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/45"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRightIcon className="h-3 w-3" aria-hidden />
              <span className="text-white/80">About Us</span>
            </nav>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easePremium }}
              className="section-eyebrow section-eyebrow-light mb-4"
            >
              About Us
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: easePremium }}
              className="max-w-xl font-['Montserrat'] text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold uppercase leading-[1.05] tracking-[0.02em]"
            >
              {aboutPage.tagline}
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.2, ease: easePremium }}
              className="red-bar mt-6 origin-left"
            />
          </div>

          <div className="relative min-h-[16rem] sm:min-h-[20rem] lg:min-h-[34rem]">
            <img
              src={TEAM_IMAGE}
              alt="Crescat Consulting team"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/25 to-[#0A0A0A]/20 lg:bg-gradient-to-r lg:from-[#0A0A0A] lg:via-[#0A0A0A]/20 lg:to-transparent" />
            <div className="absolute inset-y-0 left-0 hidden w-px bg-[#E4271F] lg:block" aria-hidden />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-custom grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-4"
          >
            <p className="section-eyebrow mb-4">Kochi, India</p>
            <h2 className="font-['Montserrat'] text-2xl font-extrabold uppercase leading-tight tracking-wide text-[#0A0A0A] md:text-3xl">
              Who we are
            </h2>
            <div className="red-bar mt-6" />
          </motion.div>
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6 text-base leading-[1.8] text-[var(--crescat-gray)] md:text-[1.05rem] lg:col-span-8"
          >
            <p>{aboutPage.intro1}</p>
            <p className="border-t border-[var(--crescat-border)] pt-6">{aboutPage.intro2}</p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <MotionLink to="/services" className="btn-red btn-shine gap-2">
                Discover Service
                <ArrowRightIcon className="h-4 w-4" />
              </MotionLink>
              <MotionLink to="/contact" className="btn-outline-red">
                Get In Touch
              </MotionLink>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0A0A0A] text-white">
        <div className="h-[3px] bg-[#E4271F]" />
        <dl className="container-custom grid grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`px-2 py-8 text-center sm:py-10 ${
                index % 2 === 0 ? "max-lg:border-r max-lg:border-white/10" : ""
              } ${index < 2 ? "max-lg:border-b max-lg:border-white/10" : ""} ${
                index > 0 ? "lg:border-l lg:border-white/10" : ""
              }`}
            >
              <dt className="font-['Montserrat'] text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-none">
                {item.value}
              </dt>
              <dd className="mt-2 font-['Montserrat'] text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/55 sm:text-xs">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-[#0A0A0A] text-white">
        <div className="container-custom py-16 md:py-24">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-10 max-w-xl md:mb-14"
          >
            <p className="section-eyebrow section-eyebrow-light mb-4">Sectors we support</p>
            <h2 className="section-title section-title-light">Industries We Serve</h2>
            <div className="red-bar mt-6" />
          </motion.div>

          <div className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {industryDetails.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={selected}
                  className={`shrink-0 border px-3.5 py-2 font-['Montserrat'] text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    selected
                      ? "border-[#E4271F] bg-[#E4271F] text-white"
                      : "border-white/15 text-white/70"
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
                {industryDetails.map((item, index) => {
                  const selected = index === active;
                  return (
                    <li key={item.id} className="border-b border-white/10">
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
                          {String(index + 1).padStart(2, "0")}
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

            <div className="lg:col-span-8">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={industry.id}
                    src={industry.image}
                    alt={industry.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: easePremium }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <p className="font-['Montserrat'] text-xs font-bold tracking-[0.22em] text-[#ff6b63]">
                    {String(active + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-['Montserrat'] text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
                    {industry.title}
                  </h3>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={industry.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: easePremium }}
                  className="mt-8 grid gap-8 md:grid-cols-2"
                >
                  <div>
                    <p className="section-eyebrow section-eyebrow-light mb-3">Industry Overview</p>
                    <p className="text-sm leading-[1.8] text-white/72 sm:text-base">
                      {stripLabel(industry.overview)}
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    <p className="section-eyebrow section-eyebrow-light mb-3">Recruitment Needs</p>
                    <p className="text-sm leading-[1.8] text-white/72 sm:text-base">
                      {stripLabel(industry.recruitmentNeeds)}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-12 max-w-4xl border-t border-white/10 pt-8 text-base leading-[1.8] text-white/70 md:mt-16">
            {aboutPage.industriesClosing}
          </p>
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

export default AboutPage;
