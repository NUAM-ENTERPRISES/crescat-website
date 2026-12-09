import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const parseStatValue = (value) => {
  const match = String(value).match(/^([\d.]+)(.*)$/);
  if (!match) return { number: 0, suffix: value };
  return { number: parseFloat(match[1]), suffix: match[2] || "" };
};

const CountUp = ({ value, className = "", duration = 1.4 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { number, suffix } = parseStatValue(value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;

    let frame = 0;
    const totalFrames = Math.round(duration * 60);
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(number * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, number, duration]);

  const formatted =
    suffix === "%" ? Math.round(display) : Number.isInteger(number) ? Math.round(display) : display.toFixed(0);

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {formatted}
      {suffix}
    </motion.p>
  );
};

export default CountUp;