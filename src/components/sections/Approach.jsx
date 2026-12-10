import { motion } from "framer-motion";
import { siteContent } from "../../data/siteContent";
import SectionHeading from "../common/SectionHeading";

const Approach = () => {
  const { approach } = siteContent;

  return (
    <section id="approach" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-px h-64 bg-gradient-to-b from-transparent via-[#C9A962]/30 to-transparent hidden lg:block" />

      <div className="container-custom">
        <SectionHeading
          label="Approach"
          title={approach.title}
          subtitle={approach.subtitle}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-[#5C6B66] text-lg md:text-xl text-center max-w-3xl mx-auto mb-20 leading-relaxed font-light"
        >
          {approach.description}
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-20">
          {approach.steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative group text-center"
            >
              {idx < approach.steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[55%] w-[90%] h-px">
                  <div className="w-full h-px bg-gradient-to-r from-[#C9A962]/50 to-[#C9A962]/10" />
                </div>
              )}

              <div className="relative mx-auto mb-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1A2E2A] to-[#3D5C56] flex items-center justify-center mx-auto shadow-xl shadow-[#1A2E2A]/15 group-hover:shadow-[#C9A962]/20 transition-shadow duration-500">
                  <span className="text-2xl font-['Montserrat'] text-[#C9A962]">{idx + 1}</span>
                </div>
                <div className="absolute inset-0 rounded-full border border-[#C9A962]/20 scale-125 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </div>

              <h3 className="text-3xl text-[#1A2E2A] mb-4">{step.title}</h3>
              <p className="text-[#5C6B66] leading-relaxed font-light max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-3xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#C9A962]/5 via-[#C9A962]/10 to-[#C9A962]/5 rounded-3xl" />
          <div className="relative luxury-card p-10 md:p-14 text-center border-[#C9A962]/20">
            <div className="flex justify-center mb-6">
              <span className="text-[#C9A962] text-2xl">✦</span>
            </div>
            <p className="text-[#1A2E2A] text-xl md:text-2xl leading-relaxed font-['Montserrat'] italic font-light">
              {approach.reassurance}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Approach;
