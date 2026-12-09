import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import AnimatedWords from "./AnimatedText";
import { easePremium, lineDraw } from "../../utils/motion";

const PageHero = ({
  title,
  subtitle,
  image = "https://images.unsplash.com/photo-1521737711862-e3b97375f902?w=1920&q=80",
}) => {
  const longTitle = title.length > 42;

  return (
    <section className="relative pt-[calc(5.5rem+env(safe-area-inset-top,0px))] md:pt-36 pb-14 sm:pb-20 md:pb-24 overflow-hidden">
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: easePremium }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="hero-grain absolute inset-0" />
      </motion.div>

      <motion.div
        className="relative container-custom max-w-3xl mx-auto text-center px-1"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: easePremium }}
      >
        <nav
          className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[0.6rem] sm:text-[0.65rem] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white/50 mb-6 sm:mb-8"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="hover:text-white transition-colors py-1">
            Home
          </Link>
          <ChevronRightIcon className="w-3 h-3 opacity-50 shrink-0" />
          <span className="text-white/80 text-left sm:text-center leading-snug max-w-[18rem] sm:max-w-none">
            {title}
          </span>
        </nav>

        <p className="section-eyebrow section-eyebrow-light mb-3 sm:mb-4">Crescat Consulting</p>
        <motion.div
          variants={lineDraw}
          initial="hidden"
          animate="visible"
          className="red-bar mx-auto mb-5 sm:mb-6 origin-center"
        />
        {longTitle ? (
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: easePremium }}
            className="font-['Montserrat'] text-[clamp(1.35rem,4.5vw,2.75rem)] font-extrabold uppercase text-white mb-4 sm:mb-5 leading-snug px-1"
          >
            {title}
          </motion.h1>
        ) : (
          <AnimatedWords
            as="h1"
            text={title}
            delay={0.1}
            stagger={0.04}
            className="font-['Montserrat'] text-[clamp(1.5rem,4vw,3rem)] font-extrabold uppercase text-white mb-4 sm:mb-5 leading-tight"
          />
        )}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease: easePremium }}
            className="text-white/75 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto px-1"
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E4271F] to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: easePremium }}
      />
    </section>
  );
};

export default PageHero;