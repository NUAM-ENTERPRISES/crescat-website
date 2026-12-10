import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRightIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import MotionLink from "./MotionLink";
import { easePremium } from "../../utils/motion";

const PageMasthead = ({
  crumb,
  eyebrow,
  title,
  image,
  imageAlt,
  titleClassName = "text-[clamp(1.85rem,4.2vw,3.35rem)]",
}) => (
  <section className="bg-[#0A0A0A] text-white">
    <div className="grid lg:grid-cols-2">
      <div className="flex flex-col justify-end px-5 pb-12 pt-[calc(6.25rem+env(safe-area-inset-top,0px))] sm:px-8 lg:px-12 lg:pb-16 lg:pt-40 xl:px-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 font-['Montserrat'] text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/45"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRightIcon className="h-3 w-3" aria-hidden />
          <span className="text-white/80">{crumb}</span>
        </nav>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easePremium }}
          className="section-eyebrow section-eyebrow-light mb-4"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: easePremium }}
          className={`max-w-xl font-['Montserrat'] font-extrabold uppercase leading-[1.08] tracking-[0.02em] ${titleClassName}`}
        >
          {title}
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.2, ease: easePremium }}
          className="red-bar mt-6 origin-left"
        />
      </div>
      <div className="relative min-h-[16rem] sm:min-h-[20rem] lg:min-h-[32rem]">
        <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/25 to-[#0A0A0A]/20 lg:bg-gradient-to-r lg:from-[#0A0A0A] lg:via-[#0A0A0A]/20 lg:to-transparent" />
        <div className="absolute inset-y-0 left-0 hidden w-px bg-[#E4271F] lg:block" aria-hidden />
      </div>
    </div>
  </section>
);

export const RedClose = () => (
  <section className="bg-[#E4271F] text-white">
    <div className="container-custom grid items-end gap-8 py-16 sm:py-20 md:py-24 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <p className="font-['Montserrat'] text-[0.68rem] font-bold uppercase tracking-[0.28em] text-white/80">
          Ready to hire?
        </p>
        <h2 className="mt-4 font-['Montserrat'] text-[clamp(2.2rem,5vw,4.25rem)] font-extrabold uppercase leading-[0.95] tracking-wide">
          Let&apos;s Grow your Business
        </h2>
      </div>
      <div className="flex lg:col-span-4 lg:justify-end">
        <MotionLink
          to="/contact"
          className="inline-flex items-center gap-2 bg-white px-8 py-4 font-['Montserrat'] text-xs font-bold uppercase tracking-[0.2em] text-[#E4271F] transition-colors hover:bg-[#0A0A0A] hover:text-white sm:px-10"
        >
          Let&apos;s Talk
          <ArrowRightIcon className="h-4 w-4" />
        </MotionLink>
      </div>
    </div>
  </section>
);

export default PageMasthead;
