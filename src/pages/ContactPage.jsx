import { MapPinIcon, EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline";
import PageMasthead from "../components/common/PageMasthead";
import ContactForm from "../components/sections/ContactForm";
import { siteContent } from "../data/siteContent";

const ContactPage = () => {
  const { contact } = siteContent;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;

  return (
    <div className="bg-white">
      <PageMasthead
        crumb="Contact Us"
        eyebrow="Kochi, India"
        title="Contact Us"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600"
        imageAlt="Crescat Consulting office"
      />

      <section className="bg-[var(--crescat-surface)]">
        <div className="container-custom grid items-start gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="section-eyebrow mb-4">Reach us</p>
            <h2 className="section-title">Get In Touch</h2>
            <div className="red-bar mt-6" />
            <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--crescat-gray)]">
              Reach our Kochi office for recruitment enquiries, employer partnerships, or candidate support.
            </p>

            <ul className="mt-10 divide-y divide-[var(--crescat-border)] border-y border-[var(--crescat-border)]">
              <li className="flex gap-4 py-5">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#E4271F]" aria-hidden />
                <div>
                  <p className="font-['Montserrat'] text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                    Office
                  </p>
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 block text-sm leading-relaxed text-[var(--crescat-gray)] transition-colors hover:text-[#E4271F]"
                  >
                    {contact.address}
                  </a>
                </div>
              </li>
              <li className="flex gap-4 py-5">
                <EnvelopeIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#E4271F]" aria-hidden />
                <div>
                  <p className="font-['Montserrat'] text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                    Email
                  </p>
                  <ul className="mt-2 space-y-1">
                    {contact.emails.map((email) => (
                      <li key={email}>
                        <a
                          href={`mailto:${email}`}
                          className="text-sm text-[var(--crescat-gray)] transition-colors hover:text-[#E4271F]"
                        >
                          {email}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
              <li className="flex gap-4 py-5">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#E4271F]" aria-hidden />
                <div>
                  <p className="font-['Montserrat'] text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A]">
                    Phone
                  </p>
                  <ul className="mt-2 space-y-1">
                    {contact.phones.map((phone) => (
                      <li key={phone}>
                        <a
                          href={`tel:${phone.replace(/\s/g, "")}`}
                          className="text-sm text-[var(--crescat-gray)] transition-colors hover:text-[#E4271F]"
                        >
                          {phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
          </div>

          <div className="border border-[var(--crescat-border)] bg-white p-6 sm:p-8 lg:col-span-7 md:p-10">
            <ContactForm framed={false} />
          </div>
        </div>
      </section>

      <section className="bg-[#0A0A0A] text-white">
        <div className="container-custom flex flex-col items-start justify-between gap-6 py-12 sm:py-16 md:flex-row md:items-center">
          <div>
            <p className="section-eyebrow section-eyebrow-light mb-3">Prefer WhatsApp?</p>
            <p className="max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
              Chat with our team for quick updates on openings and documentation.
            </p>
          </div>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn-touch inline-flex items-center justify-center bg-[#25D366] px-8 py-3.5 font-['Montserrat'] text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#1fb855]"
          >
            WhatsApp Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
