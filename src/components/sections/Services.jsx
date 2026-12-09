import { motion } from "framer-motion";
import {
  UserIcon,
  HeartIcon,
  UsersIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { siteContent } from "../../data/siteContent";
import SectionHeading from "../common/SectionHeading";

const iconMap = {
  UserIcon,
  HeartIcon,
  UsersIcon,
  SparklesIcon,
};

const Services = () => {
  const { services } = siteContent;

  return (
    <section id="services" className="section-padding bg-[#F0EBE3] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.4] pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#C9A962]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#6B9080]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        <SectionHeading
          label="Services"
          title="How I Can Help"
          subtitle="Bespoke therapeutic support, thoughtfully tailored to your unique journey."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || UserIcon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group luxury-card p-8 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A962]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1A2E2A] to-[#3D5C56] flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-[#C9A962]/20 transition-shadow duration-500">
                  <Icon className="w-6 h-6 text-[#C9A962]" strokeWidth={1.5} />
                </div>

                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9A962] mb-3 block">
                  0{idx + 1}
                </span>

                <h3 className="text-2xl text-[#1A2E2A] mb-4 leading-tight">
                  {service.title}
                </h3>
                <p className="text-[#5C6B66] text-sm leading-relaxed font-light">
                  {service.description}
                </p>

                <div className="mt-6 w-8 h-px bg-[#C9A962]/30 group-hover:w-12 transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
