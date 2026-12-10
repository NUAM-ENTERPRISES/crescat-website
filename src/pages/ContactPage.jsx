import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRightIcon, EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import ContactForm from "../components/sections/ContactForm";
import { siteContent } from "../data/siteContent";
import { easePremium, fadeUp, staggerContainer } from "../utils/motion";

const ContactPage = () => {
  const reduce = useReducedMotion();
  const { contact } = siteContent;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&z=15&output=embed`;
  const words = "Contact Us".split(" ");

  const channels = [
    {
      icon: MapPinIcon,
      label: "Office",
      body: (
        <a href={mapsHref} target="_blank" rel="noreferrer" className="transition-colors duration-300 hover:text-[#E10600]">
          {contact.address}
        </a>
      ),
    },
    {
      icon: EnvelopeIcon,
      label: "Email",
      body: (
        <ul className="space-y-1">
          {contact.emails.map((email) => (
            <li key={email}>
              <a href={`mailto:${email}`} className="transition-colors duration-300 hover:text-[#E10600]">
                {email}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
    {
      icon: PhoneIcon,
      label: "Phone",
      body: (
        <ul className="space-y-1">
          {contact.phones.map((phone) => (
            <li key={phone}>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="transition-colors duration-300 hover:text-[#E10600]">
                {phone}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="bg-white text-[#111111]">
      <section className="relative overflow-hidden bg-[#111111] pt-[7.5rem] text-white sm:pt-[8.25rem]">
        <div className="hero-grain pointer-events-none absolute inset-0 opacity-[0.18]" aria-hidden />
        <div className="container-custom relative pb-14 pt-8 lg:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/50"
          >
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRightIcon className="h-3 w-3" aria-hidden />
            <span className="text-white">Contact Us</span>
          </nav>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easePremium }}
            className="inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[#E10600]"
          >
            <motion.span
              className="inline-block h-px w-8 origin-left bg-[#E10600]"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: easePremium }}
            />
            Kochi, India
          </motion.p>
          <h1 className="mt-4 text-[clamp(2.6rem,5.4vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
            {words.map((word, index) => (
              <span key={word} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, delay: 0.08 + index * 0.06, ease: easePremium }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: easePremium }}
            className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base"
          >
            Reach our Kochi office for recruitment enquiries, employer partnerships, or candidate support.
          </motion.p>
        </div>
      </section>

      <section className="bg-[#F3F3F3]">
        <div className="container-custom grid items-start gap-10 py-16 md:py-24 lg:grid-cols-12">
          <motion.ul
            variants={staggerContainer(0.08, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="space-y-3 lg:col-span-5"
          >
            {channels.map((channel, index) => {
              const Icon = channel.icon;
              return (
                <motion.li
                  key={channel.label}
                  variants={fadeUp}
                  whileHover={reduce ? undefined : { y: -4 }}
                  className="group bg-white p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-[#111111] text-white transition-colors duration-300 group-hover:bg-[#E10600]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.65rem] font-extrabold tracking-[0.16em] text-[#E10600]">
                        {String(index + 1).padStart(2, "0")}
                        <span className="ml-2 text-[#111111]">{channel.label}</span>
                      </p>
                      <div className="mt-2 text-sm leading-relaxed text-[#5A5A5A]">{channel.body}</div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="border-t-4 border-[#E10600] bg-white p-6 shadow-[0_18px_50px_rgba(17,17,17,0.06)] sm:p-8 lg:col-span-7 [&_.form-input]:rounded-[2px]"
          >
            <ContactForm framed={false} showQuickSubjects />
          </motion.div>
        </div>
      </section>

      <section className="bg-[#111111]">
        <div className="grid lg:grid-cols-12">
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easePremium }}
            className="relative h-72 lg:col-span-7 lg:h-[32rem]"
          >
            <iframe
              title="Crescat Consulting office on Google Maps"
              src={mapEmbed}
              className="absolute inset-0 h-full w-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center bg-white px-6 py-12 sm:px-10 lg:col-span-5 lg:px-12"
          >
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[#E10600]">Visit the desk</p>
            <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.5rem)] leading-tight">Kochi office</h2>
            <p className="mt-4 text-sm leading-[1.8] text-[#5A5A5A]">{contact.address}</p>
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-red mt-8 w-fit"
            >
              Open in Maps
            </a>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#111111] text-white">
        <div className="container-custom flex flex-col items-start justify-between gap-6 border-t border-white/10 py-12 sm:py-16 md:flex-row md:items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#E10600]">Prefer WhatsApp?</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
              Chat with our team for quick updates on openings and documentation.
            </p>
          </motion.div>
          <motion.a
            href={contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            whileHover={reduce ? undefined : { y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="btn-red btn-shine"
          >
            WhatsApp Us
          </motion.a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
