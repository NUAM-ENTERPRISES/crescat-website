import { motion } from "framer-motion";
import {
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import SectionHeader from "../common/SectionHeader";
import ContactForm from "./ContactForm";
import { siteContent } from "../../data/siteContent";

const Contact = () => {
  const { contact } = siteContent;

  return (
    <section className="section-padding surface-muted">
      <div className="container-custom">
        <SectionHeader
          eyebrow="Reach us"
          title="Get In Touch"
          subtitle="Our Kochi office supports employers and candidates across India and overseas markets."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start max-w-6xl mx-auto">
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1 min-w-0">
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pro-card text-center md:text-left"
          >
            <div className="icon-badge mx-auto md:mx-0 mb-5 w-12 h-12">
              <MapPinIcon className="w-6 h-6" />
            </div>
            <h3 className="font-['Montserrat'] text-xs font-bold uppercase tracking-[0.15em] mb-3">
              Office
            </h3>
            <p className="text-sm text-[var(--crescat-gray)] leading-relaxed">{contact.address}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="pro-card text-center md:text-left"
          >
            <div className="icon-badge mx-auto md:mx-0 mb-5 w-12 h-12">
              <EnvelopeIcon className="w-6 h-6" />
            </div>
            <h3 className="font-['Montserrat'] text-xs font-bold uppercase tracking-[0.15em] mb-3">
              Email
            </h3>
            <ul className="space-y-2">
              {contact.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="text-sm text-[var(--crescat-gray)] hover:text-[#E4271F] transition-colors"
                  >
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="pro-card text-center md:text-left"
          >
            <div className="icon-badge mx-auto md:mx-0 mb-5 w-12 h-12">
              <PhoneIcon className="w-6 h-6" />
            </div>
            <h3 className="font-['Montserrat'] text-xs font-bold uppercase tracking-[0.15em] mb-3">
              Phone
            </h3>
            <ul className="space-y-2">
              {contact.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="text-sm text-[var(--crescat-gray)] hover:text-[#E4271F] transition-colors"
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 min-w-0 w-full">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;