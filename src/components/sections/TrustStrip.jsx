import { motion } from "framer-motion";
import CountUp from "../common/CountUp";
import { siteContent } from "../../data/siteContent";
import { easePremium, staggerContainer } from "../../utils/motion";

const TrustStrip = () => {
  const { stats } = siteContent;

  return (
    <section className="relative z-20 -mt-px">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: easePremium }}
          className="bg-[#0A0A0A]/95 backdrop-blur-xl border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.45)] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10 overflow-hidden"
        >
          <motion.div
            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E4271F] to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease: easePremium }}
          />
          <motion.div
            variants={staggerContainer(0.1, 0.55)}
            initial="hidden"
            animate="visible"
            className="contents"
          >
            {stats.map((item) => (
              <motion.div
                key={item.label}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: easePremium },
                  },
                }}
                className="px-3 sm:px-6 py-6 sm:py-8 md:py-10 text-center group hover:bg-white/[0.03] transition-colors"
              >
                <CountUp value={item.value} className="stat-value" />
                <p className="stat-label">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustStrip;