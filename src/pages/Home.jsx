import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "../components/common/MotionLink";
import CountUp from "../components/common/CountUp";
import { siteContent } from "../data/siteContent";
import { easePremium, fadeUp, staggerContainer } from "../utils/motion";

const heroSrc = (width) => `${siteContent.company.heroImage}&w=${width}`;

const steps = [
  ["01", "Brief", "Role, headcount, and the destination country, agreed before we search."],
  ["02", "Shortlist", "Screened candidates, interviews, and a list your team can actually hire from."],
  ["03", "Deploy", "Visas, documents, travel, and support until people are on the ground."],
];

const markets = [
  ["01", "European Union", "Placements across EU markets, with documentation handled before travel."],
  ["02", "Middle East", "Workforce supply for projects that need people on site, on schedule."],
];

const rotatingLines = [
  "for jobs overseas.",
  "for employers worldwide.",
  "for licensed hiring abroad.",
  "for roles that need people on site.",
];

const licensedName = "Ministry of External Affairs";

const rise = (delay = 0, reduce = false) =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, delay, ease: easePremium },
      };

const Home = () => {
  const reduce = useReducedMotion();
  const [line, setLine] = useState(0);
  const [typedCount, setTypedCount] = useState(reduce ? licensedName.length : 0);
  const { company, stats, industries, keyServices, keyServicesIntro } = siteContent;

  useEffect(() => {
    if (reduce) {
      setTypedCount(licensedName.length);
      return undefined;
    }

    let count = 0;
    let timer = 0;
    let stopped = false;
    const wait = (next, delay) => {
      timer = window.setTimeout(() => {
        if (!stopped) next();
      }, delay);
    };
    const type = () => {
      if (count < licensedName.length) {
        count += 1;
        setTypedCount(count);
        wait(type, 42);
        return;
      }
      wait(erase, 1400);
    };
    const erase = () => {
      if (count > 0) {
        count -= 1;
        setTypedCount(count);
        wait(erase, 28);
        return;
      }
      wait(type, 420);
    };

    setTypedCount(0);
    wait(type, 1100);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [reduce]);

  useEffect(() => {
    if (reduce) return undefined;
    const id = window.setInterval(() => {
      setLine((current) => (current + 1) % rotatingLines.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div className="bg-white text-[#111111]">
      <section id="home" className="overflow-hidden border-b border-[#E6E6E6]">
        <div className="relative pt-[7.5rem] sm:pt-[8.25rem]">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <motion.img
              src={heroSrc(1920)}
              srcSet={`${heroSrc(800)} 800w, ${heroSrc(1280)} 1280w, ${heroSrc(1920)} 1920w`}
              sizes="100vw"
              alt=""
              fetchPriority="high"
              className="h-full w-full object-cover object-[center_30%]"
              initial={reduce ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease: easePremium }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/72 to-white/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-white/55" />
          </div>
        <div className="relative container-custom grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <motion.p
              {...rise(0.05, reduce)}
              className="inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[#E10600]"
            >
              <motion.span
                className="inline-block h-px w-8 origin-left bg-[#E10600]"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: easePremium }}
              />
              {company.badge}
            </motion.p>

            <h1 className="mt-6 max-w-xl font-['Manrope'] text-[clamp(2.45rem,4.3vw,3.65rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
              <span className="block overflow-hidden text-[#111111]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, delay: 0.12, ease: easePremium }}
                >
                  Recruiting people from India
                </motion.span>
              </span>
              <span className="relative mt-1 grid overflow-hidden text-[#E10600]">
                {rotatingLines.map((phrase) => (
                  <span key={phrase} className="invisible col-start-1 row-start-1" aria-hidden>
                    {phrase}
                  </span>
                ))}
                <span className="relative col-start-1 row-start-1">
                  <AnimatePresence>
                    <motion.span
                      key={rotatingLines[line]}
                      className="absolute inset-0 block"
                      initial={reduce ? false : { y: "40%", opacity: 0, filter: "blur(8px)" }}
                      animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: "-40%", opacity: 0, filter: "blur(8px)" }}
                      transition={{ duration: 0.85, ease: easePremium }}
                    >
                      {rotatingLines[line]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </h1>

            <motion.p {...rise(0.45, reduce)} className="mt-6 max-w-lg text-base leading-relaxed text-[#5A5A5A] sm:text-[1.05rem]">
              {company.tagline}
            </motion.p>
            <motion.p {...rise(0.55, reduce)} className="mt-3 max-w-lg text-base leading-relaxed text-[#5A5A5A]">
              {company.hireTagline}
            </motion.p>

            <motion.div {...rise(0.68, reduce)} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MotionLink to="/services" className="btn-red btn-shine gap-2">
                View services
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MotionLink>
              <MotionLink
                to="/employers"
                className="inline-flex items-center justify-center border border-[#111111] px-6 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[#111111] transition-colors duration-300 hover:bg-[#111111] hover:text-white"
              >
                For employers
              </MotionLink>
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: easePremium }}
          >
            <div className="absolute -left-3 top-8 bottom-8 hidden w-1.5 bg-[#E10600] lg:block" aria-hidden />
            <div className="overflow-hidden bg-[#111111]">
              <motion.img
                src={heroSrc(1400)}
                srcSet={`${heroSrc(800)} 800w, ${heroSrc(1200)} 1200w, ${heroSrc(1600)} 1600w`}
                sizes="(min-width: 1024px) 46vw, 100vw"
                alt={company.heroImageAlt}
                fetchPriority="high"
                className="aspect-[5/4] w-full object-cover lg:aspect-[4/3]"
                initial={reduce ? false : { scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.35, ease: easePremium }}
              />
            </div>
            <motion.aside
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85, ease: easePremium }}
              className="absolute -bottom-5 left-4 right-4 border border-white/10 bg-[#111111] px-5 py-4 text-white shadow-[0_18px_40px_rgba(17,17,17,0.28)] sm:left-6 sm:right-auto sm:max-w-xs"
            >
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#E10600]">Licensed desk</p>
              <p className="mt-1 font-['Manrope'] text-lg font-extrabold leading-snug" aria-label={licensedName}>
                <span className="relative block">
                  <span className="invisible" aria-hidden>
                    {licensedName}
                  </span>
                  <span className="absolute inset-0" aria-hidden>
                    {licensedName.slice(0, typedCount)}
                    <motion.span
                      className="ml-0.5 inline-block w-[2px] bg-[#E10600] align-[-0.08em]"
                      style={{ height: "0.9em" }}
                      animate={reduce ? { opacity: 0 } : { opacity: [1, 1, 0, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: "linear", times: [0, 0.45, 0.5, 1] }}
                    />
                  </span>
                </span>
              </p>
            </motion.aside>
          </motion.div>
        </div>
        </div>

        <div className="relative border-t border-[#E6E6E6] bg-[#F3F3F3]">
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
                  className={`px-6 py-7 transition-colors duration-300 hover:bg-white sm:px-10 ${
                    index % 2 === 0 ? "max-lg:border-r max-lg:border-[#E6E6E6]" : ""
                  } ${index < 2 ? "max-lg:border-b max-lg:border-[#E6E6E6]" : ""} ${
                    index > 0 ? "lg:border-l lg:border-[#E6E6E6]" : ""
                  }`}
                >
                  <dt>
                    {numeric ? (
                      <CountUp
                        value={item.value}
                        className="font-['Manrope'] text-3xl font-extrabold text-[#E10600]"
                      />
                    ) : (
                      <p className="font-['Manrope'] text-3xl font-extrabold text-[#E10600]">{item.value}</p>
                    )}
                  </dt>
                  <dd className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#5A5A5A]">{item.label}</dd>
                </motion.div>
              );
            })}
          </dl>
        </div>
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
            variants={staggerContainer(0.12, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-5 text-[0.98rem] leading-7 text-[#5A5A5A] lg:col-span-8"
          >
            <motion.p variants={fadeUp}>{company.heroParagraph1}</motion.p>
            <motion.p variants={fadeUp} className="border-l-2 border-[#E10600] pl-5 text-[#111111]">
              {company.heroParagraph2}
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-[#E6E6E6] bg-[#111111] text-white">
        <div className="container-custom py-14 md:py-16">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]"
          >
            How a hire moves
          </motion.p>
          <motion.ol
            variants={staggerContainer(0.12, 0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-8 grid gap-8 md:grid-cols-3"
          >
            {steps.map(([index, title, text]) => (
              <motion.li key={index} variants={fadeUp} className="relative">
                <span className="font-['Manrope'] text-5xl font-extrabold leading-none text-white/10">{index}</span>
                <h3 className="mt-3 text-xl font-extrabold">{title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65">{text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      <section className="bg-[#F3F3F3]">
        <div className="container-custom py-16 md:py-24">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">Sectors</p>
              <h2 className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)]">Industries we staff</h2>
            </motion.div>
            <MotionLink
              to="/about"
              fullWidthMobile={false}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] transition-colors hover:text-[#E10600]"
            >
              Read about our work
              <ArrowRightIcon className="h-4 w-4" />
            </MotionLink>
          </div>
          <motion.ul
            variants={staggerContainer(0.07, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {industries.map((item, index) => (
              <motion.li
                key={item.id}
                variants={fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`group flex flex-col overflow-hidden border border-[#E6E6E6] bg-white shadow-[0_0_0_rgba(17,17,17,0)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(17,17,17,0.08)] ${
                  index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                      index === 0 ? "aspect-[16/8]" : "aspect-[16/10]"
                    }`}
                  />
                </div>
                <div className="relative flex flex-1 flex-col p-5">
                  <span className="absolute top-0 left-0 h-0.5 w-0 bg-[#E10600] transition-all duration-500 group-hover:w-full" />
                  <p className="text-[0.65rem] font-bold tracking-[0.16em] text-[#E10600]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-lg font-extrabold leading-snug">{item.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5A5A5A]">{item.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-custom py-16 md:py-24">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">Services</p>
              <h2 className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)]">How we support a hire</h2>
            </motion.div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-sm leading-relaxed text-[#5A5A5A] lg:col-span-6 lg:col-start-7"
            >
              {keyServicesIntro}
            </motion.p>
          </div>
          <motion.ol
            variants={staggerContainer(0.05, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="mt-10 border-t border-[#E6E6E6]"
          >
            {keyServices.slice(0, 8).map((service, index) => (
              <motion.li
                key={service.title}
                variants={fadeUp}
                className="group relative grid gap-2 overflow-hidden border-b border-[#E6E6E6] py-5 sm:grid-cols-12 sm:gap-6 sm:px-3"
              >
                <span className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#F7F7F7] transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <span className="relative font-['Manrope'] text-sm font-extrabold text-[#E10600] transition-transform duration-300 group-hover:translate-x-1 sm:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="relative text-base font-extrabold sm:col-span-4">{service.title}</h3>
                <p className="relative text-sm leading-relaxed text-[#5A5A5A] sm:col-span-7">{service.description}</p>
              </motion.li>
            ))}
          </motion.ol>
          <div className="mt-8">
            <MotionLink to="/services" className="btn-outline-red gap-2">
              All services
              <ArrowRightIcon className="h-4 w-4" />
            </MotionLink>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="hero-grain pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden />
        <div className="container-custom relative grid gap-12 py-16 md:py-24 lg:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">Why companies call us</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.7rem)] leading-tight text-white">
              A licensed desk for overseas hiring
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/70 sm:text-base">{company.whyChoose}</p>
            <div className="mt-8">
              <MotionLink to="/contact" className="btn-red btn-shine gap-2">
                Start a brief
                <ArrowRightIcon className="h-4 w-4" />
              </MotionLink>
            </div>
          </motion.div>
          <motion.div
            variants={staggerContainer(0.14, 0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-4"
          >
            {markets.map(([index, title, text]) => (
              <motion.article
                key={title}
                variants={fadeUp}
                whileHover={reduce ? undefined : { x: 6 }}
                className="border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#E10600]/60"
              >
                <p className="text-xs font-bold tracking-[0.16em] text-[#E10600]">{index}</p>
                <h3 className="mt-2 text-2xl font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
