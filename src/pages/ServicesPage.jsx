import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "../components/common/MotionLink";
import { RedClose } from "../components/common/PageMasthead";
import { siteContent } from "../data/siteContent";
import { easePremium, fadeUp } from "../utils/motion";

const ServicesPage = () => {
  const reduce = useReducedMotion();
  const { premiumServices, keyServicesIntro } = siteContent;
  const { items } = premiumServices;
  const [active, setActive] = useState(0);
  const service = items[active];
  const words = premiumServices.title.split(" ");

  const go = (step) => setActive((index) => (index + step + items.length) % items.length);

  return (
    <div className="bg-white text-[#111111]">
      <section className="overflow-hidden bg-[#111111] pt-[7.5rem] text-white sm:pt-[8.25rem]">
        <div className="container-custom pb-14 pt-8 lg:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/50"
          >
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRightIcon className="h-3 w-3" aria-hidden />
            <span className="text-white">Services</span>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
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
                {premiumServices.eyebrow}
              </motion.p>
              <h1 className="mt-4 text-[clamp(2.6rem,5.4vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
                {words.map((word, index) => (
                  <span key={`${word}-${index}`} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.7, delay: 0.08 + index * 0.06, ease: easePremium }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: easePremium }}
              className="lg:col-span-5"
            >
              <p className="text-sm leading-7 text-white/70 sm:text-base">{keyServicesIntro}</p>
              <p className="mt-5 font-['Manrope'] text-sm font-extrabold tracking-[0.16em] text-white">
                <span className="text-[#E10600]">{String(items.length).padStart(2, "0")}</span>
                <span className="ml-3 text-white/50">services on this desk</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F3F3]">
        <div className="container-custom py-10 md:py-14">
          <div className="hidden h-[28rem] gap-2 lg:flex">
            {items.map((item, index) => {
              const open = index === active;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={open}
                  animate={{ flexGrow: open ? 5.4 : 1 }}
                  transition={{ duration: reduce ? 0 : 0.55, ease: easePremium }}
                  className="relative h-full min-w-0 basis-0 overflow-hidden bg-[#111111] text-left"
                >
                  <motion.img
                    src={item.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    animate={{ scale: open ? 1 : 1.12, opacity: open ? 1 : 0.55 }}
                    transition={{ duration: 0.6, ease: easePremium }}
                  />
                  <span className={`absolute inset-0 transition-colors duration-500 ${open ? "bg-[#111111]/25" : "bg-[#111111]/60"}`} />
                  <motion.span
                    className="absolute top-0 left-0 h-1 bg-[#E10600]"
                    initial={false}
                    animate={{ width: open ? "100%" : "0%" }}
                    transition={{ duration: 0.45, ease: easePremium }}
                  />
                  {open ? (
                    <span className="absolute bottom-5 left-5 bg-white px-3 py-2 text-sm font-extrabold text-[#111111]">
                      {item.title}
                    </span>
                  ) : (
                    <span className="absolute inset-0 flex flex-col items-center justify-between py-5">
                      <span className="text-xs font-extrabold text-[#E10600]">{String(index + 1).padStart(2, "0")}</span>
                      <span className="origin-center -rotate-90 whitespace-nowrap text-sm font-extrabold tracking-wide text-white">
                        {item.title}
                      </span>
                      <span className="h-6 w-px bg-white/40" />
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 lg:hidden">
            {items.map((item, index) => {
              const open = index === active;
              return (
                <div key={item.id} className="overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={open}
                    className="flex w-full items-center gap-3 text-left"
                  >
                    <img src={item.image} alt="" className="h-16 w-20 shrink-0 object-cover" />
                    <span className="min-w-0 flex-1 py-3 pr-3">
                      <span className={`block text-[0.65rem] font-extrabold ${open ? "text-[#E10600]" : "text-[#8A8A8A]"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="block text-sm font-extrabold leading-snug">{item.title}</span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: easePremium }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#E6E6E6] px-4 py-4 text-sm leading-[1.75] text-[#5A5A5A]">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={service.id}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: easePremium }}
              aria-live="polite"
              className="relative mt-3 hidden overflow-hidden bg-white lg:block"
            >
              <span className="pointer-events-none absolute -top-4 right-6 font-['Manrope'] text-[8rem] font-extrabold leading-none text-[#F3F3F3]">
                {String(active + 1).padStart(2, "0")}
              </span>
              <div className="relative grid gap-8 p-8 xl:grid-cols-12 xl:p-10">
                <div className="xl:col-span-4">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">
                    {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 text-[clamp(1.8rem,2.6vw,2.6rem)] leading-tight">{service.title}</h2>
                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      className="border border-[#E6E6E6] px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] hover:border-[#E10600] hover:text-[#E10600]"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      className="border border-[#E6E6E6] px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] hover:border-[#E10600] hover:text-[#E10600]"
                    >
                      Next
                    </button>
                  </div>
                </div>
                <div className="xl:col-span-8">
                  <p className="max-w-3xl text-sm leading-[1.85] text-[#3A3A3A] sm:text-base">{service.description}</p>
                  <div className="mt-6">
                    <MotionLink to="/contact" className="btn-red btn-shine gap-2" fullWidthMobile={false}>
                      Talk about this service
                      <ArrowRightIcon className="h-4 w-4" />
                    </MotionLink>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-white lg:hidden"
      >
        <div className="container-custom py-8">
          <MotionLink to="/contact" className="btn-red btn-shine gap-2">
            Talk about this service
            <ArrowRightIcon className="h-4 w-4" />
          </MotionLink>
        </div>
      </motion.section>

      <RedClose />
    </div>
  );
};

export default ServicesPage;
