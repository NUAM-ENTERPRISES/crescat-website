import PageHero from "../components/common/PageHero";
import Contact from "../components/sections/Contact";
import { siteContent } from "../data/siteContent";

const ContactPage = () => {
  const { contact } = siteContent;

  return (
    <div className="overflow-x-clip pb-6">
      <PageHero
        title="Contact Us"
        subtitle="Reach our Kochi office for recruitment enquiries, employer partnerships, or candidate support."
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a93?w=1920&q=80"
      />
      <Contact />
      <section className="section-padding bg-white border-t border-gray-100">
        <div className="container-custom max-w-2xl mx-auto text-center px-1">
          <h2 className="section-title mb-4 text-xl sm:text-2xl">Prefer WhatsApp?</h2>
          <p className="text-[var(--crescat-gray)] mb-8 text-sm sm:text-base leading-relaxed">
            Chat with our team for quick updates on openings and documentation.
          </p>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn-touch inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-3.5 rounded-full hover:bg-[#1fb855] transition-colors w-full sm:w-auto max-w-sm mx-auto"
          >
            WhatsApp Us
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;