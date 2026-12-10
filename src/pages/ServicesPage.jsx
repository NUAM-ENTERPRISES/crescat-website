import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageMasthead, { RedClose } from "../components/common/PageMasthead";
import { siteContent } from "../data/siteContent";
import { easePremium } from "../utils/motion";

const ServicesPage = () => {
  const { premiumServices } = siteContent;
  const { items } = premiumServices;
  const [active, setActive] = useState(0);
  const service = items[active];

  return (
    <div className="bg-white">
      <PageMasthead
        crumb="Services"
        eyebrow={premiumServices.eyebrow}
        title={premiumServices.title}
        image={items[0].image}
        imageAlt={items[0].title}
      />

      <section className="bg-[#0A0A0A] text-white">
        <div className="container-custom py-16 md:py-24">
          <div className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={selected}
                  className={`shrink-0 border px-3.5 py-2 font-['Montserrat'] text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    selected
                      ? "border-[#E4271F] bg-[#E4271F] text-white"
                      : "border-white/15 text-white/70"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="hidden lg:col-span-4 lg:block">
              <ul className="border-t border-white/10">
                {items.map((item, index) => {
                  const selected = index === active;
                  return (
                    <li key={item.id} className="border-b border-white/10">
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        aria-pressed={selected}
                        className={`flex w-full items-baseline gap-4 py-4 text-left transition-colors ${
                          selected ? "text-white" : "text-white/45 hover:text-white/80"
                        }`}
                      >
                        <span
                          className={`w-8 shrink-0 font-['Montserrat'] text-xs font-bold ${
                            selected ? "text-[#E4271F]" : "text-white/30"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-['Montserrat'] text-sm font-bold uppercase tracking-[0.05em]">
                          {item.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-8">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={service.id}
                    src={service.image}
                    alt={service.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: easePremium }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <p className="font-['Montserrat'] text-xs font-bold tracking-[0.22em] text-[#ff6b63]">
                    {String(active + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 font-['Montserrat'] text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
                    {service.title}
                  </h2>
                </div>
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={service.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: easePremium }}
                  className="mt-6 max-w-3xl text-sm leading-[1.8] text-white/75 sm:text-base"
                >
                  {service.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <RedClose />
    </div>
  );
};

export default ServicesPage;
