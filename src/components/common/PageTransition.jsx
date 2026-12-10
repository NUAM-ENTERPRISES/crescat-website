import { useEffect, useRef, useState } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { easePremium, pageTransition } from "../../utils/motion";

const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });

const PageTransition = () => {
  const location = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();
  const latest = useRef({ pathname: location.pathname, outlet });
  latest.current = { pathname: location.pathname, outlet };

  const [view, setView] = useState(latest.current);
  const [phase, setPhase] = useState("idle");
  const phaseRef = useRef("idle");
  phaseRef.current = phase;

  useEffect(() => {
    if (location.pathname === view.pathname) return undefined;
    if (reduce) {
      setView(latest.current);
      scrollTop();
      return undefined;
    }
    setPhase("cover");
    return undefined;
  }, [location.pathname, reduce, view.pathname]);

  useEffect(() => {
    if (phase === "idle") return undefined;
    const id = window.setTimeout(() => {
      if (phaseRef.current === "cover") {
        setView(latest.current);
        scrollTop();
        setPhase("reveal");
      } else if (phaseRef.current === "reveal") {
        setPhase("idle");
      }
    }, phase === "cover" ? 620 : 700);
    return () => window.clearTimeout(id);
  }, [phase]);

  const onCurtainDone = () => {
    if (phaseRef.current === "cover") {
      setView(latest.current);
      scrollTop();
      setPhase("reveal");
      return;
    }
    if (phaseRef.current === "reveal") setPhase("idle");
  };

  return (
    <>
      <motion.div key={view.pathname} {...(reduce ? pageTransition : { initial: false, animate: { opacity: 1 } })}>
        {view.outlet}
      </motion.div>

      <AnimatePresence>
        {phase !== "idle" && (
          <motion.div key="route-curtain" className="pointer-events-auto fixed inset-0 z-[90]" aria-hidden>
            <motion.div
              className="absolute inset-0 bg-[#111111]"
              style={{ transformOrigin: phase === "cover" ? "bottom" : "top" }}
              initial={{ scaleY: 0 }}
              animate={phase === "cover" ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: phase === "cover" ? 0.48 : 0.55, ease: easePremium }}
              onAnimationComplete={onCurtainDone}
            />
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: phase === "cover" ? 1 : 0, y: 0 }}
              transition={{ duration: 0.25, delay: phase === "cover" ? 0.22 : 0, ease: easePremium }}
            >
              <span className="grid h-11 w-11 place-items-center bg-[#E10600] text-xs font-extrabold text-white">CR</span>
              <p className="mt-3 font-['Manrope'] text-xs font-extrabold tracking-[0.28em] text-white">CRESCAT</p>
              <span className="mt-3 block h-px w-16 overflow-hidden bg-white/15">
                <motion.span
                  className="block h-full origin-left bg-[#E10600]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.4, ease: easePremium }}
                />
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PageTransition;
