import { motion } from "framer-motion";

const orbs = [
  { className: "top-[18%] left-[8%] w-64 h-64 bg-[#E4271F]/20", duration: 14 },
  { className: "bottom-[22%] right-[10%] w-80 h-80 bg-white/5", duration: 18 },
  { className: "top-[40%] right-[25%] w-40 h-40 bg-[#E4271F]/10", duration: 11 },
];

const HeroOrbs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
    {orbs.map((orb, i) => (
      <motion.div
        key={i}
        className={`absolute rounded-full blur-3xl ${orb.className}`}
        animate={{
          y: [0, -24, 0],
          x: [0, 12, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: orb.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

export default HeroOrbs;