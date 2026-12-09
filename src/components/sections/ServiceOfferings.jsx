import { motion } from "framer-motion";
import {
  UserGroupIcon,
  BriefcaseIcon,
  WrenchScrewdriverIcon,
  GlobeAltIcon,
  ClipboardDocumentCheckIcon,
  AcademicCapIcon,
  BanknotesIcon,
  ArrowUpRightIcon,
} from "@heroicons/react/24/outline";
import MotionLink from "../common/MotionLink";
import SectionHeader from "../common/SectionHeader";
import Reveal, { RevealItem } from "../common/Reveal";
import { siteContent } from "../../data/siteContent";

const icons = [
  UserGroupIcon,
  BriefcaseIcon,
  WrenchScrewdriverIcon,
  GlobeAltIcon,
  ClipboardDocumentCheckIcon,
  AcademicCapIcon,
  BanknotesIcon,
];

const ServiceOfferings = ({ limit, showViewAll = false }) => {
  const { offerings } = siteContent;
  const items = limit ? offerings.slice(0, limit) : offerings;

  return (
    <section className="section-padding surface-muted relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#E4271F]/5 blur-3xl pointer-events-none" />
      <div className="container-custom relative">
        <SectionHeader
          eyebrow="What we offer"
          title="Our Solutions"
          subtitle="Structured recruitment programs for employers scaling teams abroad — from bulk hiring to executive search."
        />

        <Reveal stagger className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <RevealItem key={item.id}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="pro-card group h-full flex flex-col"
                >
                  <div className="flex items-start justify-between mb-6">
                    <motion.div
                      className="icon-badge"
                      whileHover={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.45 }}
                    >
                      <Icon className="w-6 h-6" strokeWidth={1.5} />
                    </motion.div>
                    <ArrowUpRightIcon className="w-4 h-4 text-[#E4271F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="font-['Montserrat'] text-sm font-bold uppercase tracking-wide mb-3 text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--crescat-gray)] leading-relaxed flex-1">
                    {item.description}
                  </p>
                </motion.article>
              </RevealItem>
            );
          })}
        </Reveal>

        {showViewAll && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <MotionLink to="/services" className="btn-outline-red">
              View All Services
            </MotionLink>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ServiceOfferings;