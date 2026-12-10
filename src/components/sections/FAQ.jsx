import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { siteContent } from "../../data/siteContent";
import SectionHeading from "../common/SectionHeading";

const FAQ = () => {
  const { faq } = siteContent;
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="section-padding bg-[#141F1C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A962]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#6B9080]/10 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom max-w-3xl relative">
        <SectionHeading
          label="FAQ"
          title="Common Questions"
          subtitle="Thoughtful answers to help you feel prepared and at ease."
          light
        />

        <div className="space-y-4">
          {faq.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={`rounded-2xl overflow-hidden transition-all duration-500 ${
                openIndex === idx
                  ? "bg-white/10 border border-[#C9A962]/30 shadow-lg shadow-black/20"
                  : "bg-white/5 border border-white/10 hover:border-[#C9A962]/20"
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-6 md:p-7 text-left group"
              >
                <span className="font-medium text-white pr-4 text-lg font-['Montserrat']">
                  {item.question}
                </span>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    openIndex === idx
                      ? "bg-[#C9A962]/20 border border-[#C9A962]/40"
                      : "bg-white/5 border border-white/10 group-hover:border-[#C9A962]/30"
                  }`}
                >
                  <ChevronDownIcon
                    className={`w-5 h-5 text-[#C9A962] transition-transform duration-300 ${
                      openIndex === idx ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="px-6 md:px-7 pb-6 md:pb-7 text-white/65 leading-relaxed font-light border-t border-white/5 pt-5">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
