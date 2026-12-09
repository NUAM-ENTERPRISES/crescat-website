import { motion } from "framer-motion";
import { ArrowRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import AnimatedWords from "../common/AnimatedText";
import MotionLink from "../common/MotionLink";
import HeroOrbs from "../common/HeroOrbs";
import { siteContent } from "../../data/siteContent";
import TrustStrip from "./TrustStrip";
import { easePremium, lineDraw } from "../../utils/motion";

const heroSrc = (width) => `${siteContent.company.heroImage}&w=${width}`;

const Hero = () => {
  const { company } = siteContent;

  return (
    <section
      id="home"
      className="relative flex flex-col min-h-[100svh] hero-trust-offset overflow-x-clip"
    >
      <div className="absolute inset-0 overflow-hidden bg-[#0A0A0A]">
        <motion.div
          className="absolute inset-0 hero-bg-animate"
          initial={{ scale: 1.1, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: easePremium }}
        >
          <img
            src={heroSrc(1920)}
            srcSet={`${heroSrc(640)} 640w, ${heroSrc(1280)} 1280w, ${heroSrc(1920)} 1920w, ${heroSrc(2400)} 2400w`}
            sizes="100vw"
            alt={company.heroImageAlt}
            className="hero-photo absolute inset-0 h-full w-full object-cover object-[center_30%] sm:object-center"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>

        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/55 via-transparent to-[#0A0A0A]/80"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-[#E4271F]/20 via-transparent to-transparent opacity-90"
          aria-hidden
        />
        <div className="absolute inset-0 hero-vignette" aria-hidden />
        <div className="absolute inset-0 hero-overlay" />
        <HeroOrbs />
        <div className="hero-grain absolute inset-0 opacity-[0.18]" />

        {/* Side accents — desktop */}
        <div
          className="hidden lg:block absolute left-8 xl:left-12 top-1/3 bottom-1/3 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"
          aria-hidden
        />
        <div
          className="hidden lg:block absolute right-8 xl:right-12 top-1/4 w-24 h-24 border border-white/10"
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex-1 flex items-center container-custom pt-24 sm:pt-28 pb-10 md:pt-32 lg:pt-40">
        <div className="w-full max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: easePremium }}
            className="hero-badge inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2.5 mb-6 sm:mb-7 border border-white/20 bg-white/[0.07] backdrop-blur-xl text-white/95 text-[0.6rem] sm:text-[0.65rem] font-['Montserrat'] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.26em] max-w-full"
          >
            <motion.span
              className="relative flex h-2 w-2 shrink-0"
              aria-hidden
            >
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#E4271F] opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E4271F]" />
            </motion.span>
            <span className="leading-snug">{company.badge}</span>
          </motion.span>

          <p className="section-eyebrow section-eyebrow-light mb-3 sm:mb-4 tracking-[0.32em] text-[0.6rem] sm:text-[0.6875rem]">
            Overseas recruitment
          </p>

          <AnimatedWords
            as="h1"
            text={company.heroTitle}
            delay={0.12}
            stagger={0.03}
            className="font-['Montserrat'] text-[clamp(1.5rem,6vw,3.35rem)] font-extrabold uppercase text-white leading-[1.1] tracking-[0.04em] sm:tracking-wide mb-4 sm:mb-5 px-1 drop-shadow-[0_4px_32px_rgba(0,0,0,0.55)]"
          />

          <motion.div
            variants={lineDraw}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.35 }}
            className="hero-title-accent mb-6 sm:mb-8 origin-center"
          />

          <p className="hero-lead text-white/50 text-xs sm:text-sm uppercase tracking-[0.22em] font-['Montserrat'] font-semibold mb-5 sm:mb-6 max-w-xl mx-auto px-1">
            {company.tagline}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: easePremium }}
            className="mx-auto mb-8 sm:mb-10 max-w-2xl sm:max-w-3xl rounded-sm border border-white/10 bg-black/25 backdrop-blur-md px-4 py-5 sm:px-6 sm:py-6 text-left sm:text-center shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
          >
            <p className="hero-lead text-white/90 text-[0.9375rem] sm:text-base md:text-lg leading-relaxed mb-4">
              {company.heroParagraph1}
            </p>
            <p className="hero-lead text-white/70 text-[0.875rem] sm:text-base leading-relaxed border-t border-white/10 pt-4">
              {company.heroParagraph2}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52, ease: easePremium }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-md sm:max-w-none mx-auto"
          >
            <MotionLink to="/services" className="btn-red btn-shine sm:min-w-[220px] gap-2">
              Discover Service
              <ArrowRightIcon className="w-4 h-4 shrink-0" />
            </MotionLink>
            <MotionLink
              to="/contact"
              className="btn-ghost-light sm:min-w-[200px] !shadow-none border-white/35"
            >
              Get In Touch
            </MotionLink>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#hero-stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="relative z-10 hidden sm:flex flex-col items-center gap-2 mx-auto mb-6 text-white/35 hover:text-white/60 transition-colors group"
        aria-label="Scroll to highlights"
      >
        <span className="text-[0.6rem] font-['Montserrat'] font-semibold uppercase tracking-[0.28em]">
          Explore
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDownIcon className="w-5 h-5" />
        </motion.span>
      </motion.a>

      <div
        id="hero-stats"
        className="relative z-10 mt-auto translate-y-[38%] sm:translate-y-1/2 px-0 scroll-mt-24"
      >
        <TrustStrip />
      </div>
    </section>
  );
};

export default Hero;