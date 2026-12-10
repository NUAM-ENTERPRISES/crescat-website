import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "../../data/siteContent";
import { easePremium } from "../../utils/motion";

const letters = "CRESCAT".split("");

const Loader = () => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading Crescat Consulting"
      initial={{ opacity: 1 }}
      exit={
        reduce
          ? { opacity: 0, transition: { duration: 0.25 } }
          : { scaleY: 0, transition: { duration: 0.7, ease: easePremium } }
      }
      style={{ transformOrigin: "top" }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#111111]"
    >
      <div className="flex items-center gap-3">
        <motion.span
          className="grid h-12 w-12 place-items-center bg-[#E10600] text-sm font-extrabold text-white"
          initial={reduce ? false : { scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: easePremium }}
        >
          CR
        </motion.span>
        <p className="font-['Manrope'] text-[2rem] font-extrabold tracking-tight text-white">
          {letters.map((letter, index) => (
            <span key={`${letter}-${index}`} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className={`inline-block ${index >= 4 ? "text-[#E10600]" : "text-white"}`}
                initial={reduce ? false : { y: "120%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.5, delay: 0.12 + index * 0.045, ease: easePremium }}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </p>
      </div>
      <div className="mt-7 h-0.5 w-40 overflow-hidden bg-white/10">
        <motion.div
          className="h-full origin-left bg-[#E10600]"
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.95, delay: 0.2, ease: easePremium }}
        />
      </div>
      <motion.p
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.4 }}
        className="mt-4 text-[0.65rem] font-semibold tracking-[0.18em] text-white/50 uppercase"
      >
        {siteContent.company.badge}
      </motion.p>
    </motion.div>
  );
};

export default Loader;
