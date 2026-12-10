import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { MapPinIcon, EnvelopeIcon, PhoneIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import Logo from "../components/common/Logo";
import { siteContent } from "../data/siteContent";
import { easePremium, fadeUp, staggerContainer } from "../utils/motion";

const FooterLink = ({ to, children }) => (
  <Link to={to} className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors duration-300 hover:text-white">
    <span className="h-px w-0 bg-[#E10600] transition-all duration-300 group-hover:w-3" />
    {children}
  </Link>
);

const Footer = () => {
  const reduce = useReducedMotion();
  const { contact, nav, company } = siteContent;
  const year = new Date().getFullYear();
  const hover = reduce ? undefined : { x: 4 };

  return (
    <footer className="relative overflow-hidden bg-[#111111] text-white">
      <div className="hero-grain pointer-events-none absolute inset-0 opacity-[0.14]" aria-hidden />
      <motion.div
        className="h-1 origin-left bg-[#E10600]"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: easePremium }}
      />

      <div className="relative border-b border-white/10">
        <div className="container-custom flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between md:py-14">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#E10600]">Start a hire</p>
            <h2 className="mt-3 max-w-lg text-[clamp(1.8rem,3.4vw,2.8rem)] leading-tight text-white">
              Talk to the Kochi desk.
            </h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <Link
              to="/contact"
              className="btn-red btn-shine inline-flex items-center gap-2 px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em]"
            >
              Get in touch
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        variants={staggerContainer(0.08, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className="container-custom relative grid gap-10 py-14 lg:grid-cols-12"
      >
        <motion.div variants={fadeUp} className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{company.tagline}</p>
        </motion.div>

        <motion.div variants={fadeUp} className="lg:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E10600]">Company</h3>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.path}>
                <FooterLink to={item.path}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={fadeUp} className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E10600]">Markets</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            {["European Union", "Middle East", "Ship building", "Engineering", "Health care"].map((market) => (
              <li key={market} className="flex items-center gap-2">
                <span className="h-1 w-1 bg-[#E10600]" />
                {market}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={fadeUp} className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E10600]">Kochi office</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li>
              <motion.a
                whileHover={hover}
                href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`}
                target="_blank"
                rel="noreferrer"
                className="flex gap-2 leading-relaxed transition-colors duration-300 hover:text-white"
              >
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#E10600]" />
                {contact.address}
              </motion.a>
            </li>
            {contact.emails.map((email) => (
              <li key={email}>
                <motion.a
                  whileHover={hover}
                  href={`mailto:${email}`}
                  className="flex gap-2 transition-colors duration-300 hover:text-white"
                >
                  <EnvelopeIcon className="h-4 w-4 shrink-0 text-[#E10600]" />
                  {email}
                </motion.a>
              </li>
            ))}
            {contact.phones.map((phone) => (
              <li key={phone}>
                <motion.a
                  whileHover={hover}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="flex gap-2 transition-colors duration-300 hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0 text-[#E10600]" />
                  {phone}
                </motion.a>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <div className="relative border-t border-white/10">
        <div className="container-custom flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>{company.badge}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
