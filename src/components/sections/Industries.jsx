import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { siteContent } from "../../data/siteContent";
import { easePremium, imageReveal } from "../../utils/motion";

const Industries = () => {
  const { industries } = siteContent;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const current = industries[index];

  const go = (nextIndex) => {
    setDirection(nextIndex > index ? 1 : -1);
    setIndex(nextIndex);
  };

  const prev = () => go(index === 0 ? industries.length - 1 : index - 1);
  const next = () => go(index === industries.length - 1 ? 0 : index + 1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i === industries.length - 1 ? 0 : i + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, [industries.length]);

  const slideOffset = direction > 0 ? 48 : -48;

  return (
    <section className="bg-[#0A0A0A] text-white overflow-x-clip w-full">
      <div className="grid lg:grid-cols-12 min-h-0 lg:min-h-[32rem] w-full min-w-0">
        <div className="lg:col-span-7 relative min-h-[14rem] sm:min-h-[18rem] lg:min-h-full overflow-hidden min-w-0 w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={imageReveal}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-0"
            >
              <motion.img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
                initial={{ x: slideOffset }}
                animate={{ x: 0 }}
                transition={{ duration: 0.75, ease: easePremium }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/40 to-[#0A0A0A]" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center section-padding !py-10 sm:!py-14 lg:pl-4 xl:pl-8 min-w-0 w-full max-w-full overflow-x-clip box-border">
          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="section-eyebrow section-eyebrow-light mb-4"
          >
            Industries We Serve
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easePremium }}
            className="red-bar mb-6 origin-left"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: easePremium }}
              className="w-full min-w-0 max-w-full"
            >
              <h3 className="text-lg sm:text-2xl md:text-[1.75rem] font-bold uppercase mb-4 sm:mb-5 leading-snug tracking-wide break-words [overflow-wrap:anywhere] pr-0.5">
                {current.title}
              </h3>
              <p className="text-white/72 leading-relaxed mb-6 sm:mb-8 w-full max-w-full sm:max-w-md text-[0.9375rem] sm:text-base break-words [overflow-wrap:anywhere]">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="flex flex-wrap gap-2 mb-6 sm:mb-8 w-full min-w-0 max-w-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.04 } },
            }}
          >
            {industries.map((ind, i) => (
              <motion.button
                key={ind.id}
                type="button"
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 },
                }}
                onClick={() => go(i)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`shrink-0 text-[0.625rem] sm:text-[0.65rem] uppercase tracking-[0.1em] sm:tracking-[0.12em] px-2.5 sm:px-3 py-2 min-h-[2.5rem] border transition-colors max-w-full ${
                  i === index
                    ? "bg-[#E4271F] border-[#E4271F] text-white shadow-[0_8px_24px_rgba(228,39,31,0.35)]"
                    : "border-white/20 text-white/60 hover:border-white/40 hover:text-white"
                }`}
              >
                {ind.title.split(" ")[0]}
              </motion.button>
            ))}
          </motion.div>

          <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 w-full min-w-0 max-w-full flex-wrap sm:flex-nowrap">
            <motion.button
              type="button"
              onClick={prev}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 border border-white/25 flex items-center justify-center hover:bg-[#E4271F] hover:border-[#E4271F] transition-colors"
              aria-label="Previous industry"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              onClick={next}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 border border-white/25 flex items-center justify-center hover:bg-[#E4271F] hover:border-[#E4271F] transition-colors"
              aria-label="Next industry"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </motion.button>
            <div className="flex-1 h-px bg-white/10 mx-2 max-w-[120px] overflow-hidden">
              <motion.div
                className="h-full bg-[#E4271F]"
                animate={{ width: `${((index + 1) / industries.length) * 100}%` }}
                transition={{ duration: 0.45, ease: easePremium }}
              />
            </div>
            <span className="text-xs text-white/45 tabular-nums font-mono">
              {String(index + 1).padStart(2, "0")}/{String(industries.length).padStart(2, "0")}
            </span>
          </div>

          <Link
            to="/employers"
            className="btn-outline-red btn-block sm:btn-inline-sm !border-white/40 !text-white hover:!bg-[#E4271F] hover:!border-[#E4271F] sm:w-fit w-full max-w-full box-border"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Industries;