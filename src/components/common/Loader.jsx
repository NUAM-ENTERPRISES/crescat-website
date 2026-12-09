import { motion } from "framer-motion";
import { easePremium } from "../../utils/motion";

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.55, ease: easePremium }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0A0A0A] overflow-hidden"
    >
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-[#E4271F]/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative flex flex-col items-center gap-8">
        <motion.div
          initial={{ letterSpacing: "0.5em", opacity: 0 }}
          animate={{ letterSpacing: "0.2em", opacity: 1 }}
          transition={{ duration: 0.8, ease: easePremium }}
          className="font-['Montserrat'] text-2xl md:text-3xl font-extrabold text-white"
        >
          CRESCAT
        </motion.div>
        <div className="w-48 h-0.5 bg-white/10 overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-gradient-to-r from-[#E4271F] via-[#ff6b63] to-[#E4271F]"
            initial={{ width: "0%", x: "-100%" }}
            animate={{ width: "100%", x: "0%" }}
            transition={{ duration: 0.95, ease: easePremium }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;