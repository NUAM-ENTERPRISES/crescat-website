import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { easePremium } from "../../utils/motion";

const useNarrowScreen = () => {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return narrow;
};

const AnimatedWords = ({
  text,
  className = "",
  as: Tag = "span",
  delay = 0,
  stagger = 0.035,
}) => {
  const narrow = useNarrowScreen();
  const words = text.split(/\s+/).filter(Boolean);
  const useSimple = narrow || text.length > 52 || words.length > 8;

  if (useSimple) {
    return (
      <Tag className={className}>
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay, ease: easePremium }}
          className="block"
        >
          {text}
        </motion.span>
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "110%", opacity: 0, rotate: 2 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{
              duration: 0.7,
              delay: delay + index * stagger,
              ease: easePremium,
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export default AnimatedWords;