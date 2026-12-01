"use client";

import { motion } from "framer-motion";

interface ServiceItem {
  title: string;
  description: string;
}

interface ServicesProps {
  dict: {
    title: string;
    accent: string;
    subtitle: string;
    list: ServiceItem[];
    cta: string;
  };
}

export default function Services({ dict }: ServicesProps) {
  return (
    <section id="services" className="scroll-mt-14 py-8 md:py-12 relative">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-brand-text">
            {dict.title}{" "}
            <span className="text-brand-purple">{dict.accent}</span>.
          </h2>
          <p className="text-brand-text/60 font-medium max-w-2xl mx-auto mt-4 text-lg">
            {dict.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {dict.list.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="bg-white border border-brand-text/10 rounded-[32px] p-6 md:p-8 shadow-sm hover:shadow-xl hover:border-brand-purple/20 transition-all duration-300 h-full">
                <h3 className="text-xl md:text-2xl font-black text-brand-text leading-tight mb-3">
                  {item.title}
                </h3>
                <p className="text-brand-text/70 font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-brand-purple hover:bg-brand-purple/90 text-white font-black rounded-full shadow-md transition-colors text-base"
          >
            {dict.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
