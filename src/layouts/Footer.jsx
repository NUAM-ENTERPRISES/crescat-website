import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  ArrowUpRightIcon,
} from "@heroicons/react/24/outline";
import Logo from "../components/common/Logo";
import { siteContent } from "../data/siteContent";
import { easePremium } from "../utils/motion";

const Footer = () => {
  const { contact, nav, company, stats } = siteContent;
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0A0A0A] text-white overflow-hidden">
      <div className="footer-accent" />
      <div className="absolute inset-0 hero-grain opacity-[0.12] pointer-events-none" aria-hidden />
      <div className="absolute top-0 right-0 w-[min(100%,28rem)] h-[min(100%,20rem)] bg-[radial-gradient(ellipse_at_top_right,rgba(228,39,31,0.14),transparent_70%)] pointer-events-none" />

      {/* Stats strip */}
      <div className="relative border-b border-white/[0.08]">
        <div className="container-custom py-8 sm:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: easePremium }}
                className="text-center sm:text-left border-white/[0.06] odd:border-r even:lg:border-r lg:[&:not(:last-child)]:border-r lg:pr-6"
              >
                <p className="stat-value text-[#E4271F]">{stat.value}</p>
                <p className="stat-label !text-white/50 !mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-custom relative pt-12 sm:pt-14 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 mb-12 sm:mb-14">
          <div className="lg:col-span-4 min-w-0">
            <Logo light className="mb-4" />
            <p className="font-['Montserrat'] text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/40 mb-4">
              {company.name}
            </p>
            <p className="text-sm text-white/55 leading-relaxed mb-6 max-w-sm">{company.tagline}</p>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#E4271F]/10 border border-[#E4271F]/30 text-[0.625rem] font-['Montserrat'] font-bold uppercase tracking-[0.18em] text-[#E4271F]">
              {company.badge}
            </span>
          </div>

          <div className="lg:col-span-2">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 min-w-0">
            <h3 className="footer-heading">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-3 text-sm text-white/60 hover:text-white transition-colors group"
                >
                  <MapPinIcon className="w-5 h-5 text-[#E4271F] shrink-0 mt-0.5" />
                  <span className="leading-relaxed break-words">{contact.address}</span>
                  <ArrowUpRightIcon className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-60 transition-opacity hidden sm:block" />
                </a>
              </li>
              {contact.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="flex gap-3 text-sm text-white/60 hover:text-white transition-colors">
                    <EnvelopeIcon className="w-5 h-5 text-[#E4271F] shrink-0" />
                    {e}
                  </a>
                </li>
              ))}
              {contact.phones.map((p) => (
                <li key={p}>
                  <a
                    href={`tel:${p.replace(/\s/g, "")}`}
                    className="flex gap-3 text-sm text-white/60 hover:text-white transition-colors"
                  >
                    <PhoneIcon className="w-5 h-5 text-[#E4271F] shrink-0" />
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 sm:col-span-2">
            <h3 className="footer-heading">Connect</h3>
            <p className="text-sm text-white/55 leading-relaxed mb-5 max-w-xs">
              New openings and visa updates — message us on WhatsApp for a fast response.
            </p>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="footer-whatsapp inline-flex w-full sm:w-auto justify-center"
            >
              Chat on WhatsApp
            </a>
            <Link
              to="/employers"
              className="mt-3 inline-flex w-full sm:w-auto justify-center items-center gap-2 px-5 py-3 border border-white/20 text-[0.65rem] font-['Montserrat'] font-semibold uppercase tracking-[0.16em] text-white/80 hover:border-[#E4271F] hover:text-white transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/40">
          <p className="order-2 md:order-1">
            © {year} {company.shortName} Consulting Pvt. Ltd. All rights reserved.
          </p>
          <p className="order-1 md:order-2 flex flex-wrap gap-x-4 gap-y-1">
            <button type="button" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </button>
            <span className="hidden sm:inline text-white/20">·</span>
            <button type="button" className="hover:text-white/70 transition-colors">
              Terms of Service
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;