"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const WHATSAPP_NUMBER = "6282121406932";

interface ServiceItem {
  title: string;
  description: string;
  price: string;
  features: string[];
  timeline: string;
  revisions: string;
}

interface ServicesProps {
  dict: {
    title: string;
    accent: string;
    subtitle: string;
    priceNote: string;
    ctaWhatsApp: string;
    list: ServiceItem[];
    cta: string;
  };
  locale: string;
}

export default function Services({ dict, locale }: ServicesProps) {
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
          <p className="text-brand-text/50 font-medium max-w-2xl mx-auto mt-2 text-sm">
            {dict.priceNote}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {dict.list.map((item, index) => {
            const message =
              locale === "id"
                ? `Halo Charlee, saya tertarik dengan paket ${item.title} (${item.price}).`
                : `Hi Charlee, I'm interested in the ${item.title} package (${item.price}).`;
            const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              message
            )}`;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="bg-white border border-brand-text/10 rounded-[32px] p-6 md:p-8 shadow-sm hover:shadow-xl hover:border-brand-purple/20 transition-all duration-300 h-full flex flex-col">
                  <h3 className="text-xl md:text-2xl font-black text-brand-text leading-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-2xl font-black text-brand-purple mb-3">
                    {item.price}
                  </p>
                  <p className="text-brand-text/70 font-medium leading-relaxed mb-5">
                    {item.description}
                  </p>
                  <ul className="space-y-2 mb-5">
                    {item.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-brand-text/80 font-medium"
                      >
                        <Check
                          className="w-5 h-5 text-brand-purple shrink-0 mt-0.5"
                          strokeWidth={3}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-brand-text/50 font-medium mb-1">
                    {item.timeline}
                  </p>
                  <p className="text-sm text-brand-text/50 font-medium mb-6">
                    {item.revisions}
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1eb856] text-white font-black rounded-full shadow-md transition-colors text-base"
                  >
                    {dict.ctaWhatsApp}
                  </a>
                </div>
              </motion.div>
            );
          })}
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
