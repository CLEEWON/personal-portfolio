// components/Faq.tsx — FAQ section + FAQPage JSON-LD (same Q&A as shown on screen)
interface FaqItem {
  question: string;
  answer: string;
}

interface FaqProps {
  dict: {
    title: string;
    accent: string;
    subtitle: string;
    list: FaqItem[];
  };
}

export default function Faq({ dict }: FaqProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.list.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-14 py-8 md:py-12 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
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

        <div className="space-y-4">
          {dict.list.map((item, index) => (
            <details
              key={index}
              className="bg-white border border-brand-text/10 rounded-[32px] px-6 md:px-8 py-5 md:py-6 shadow-sm"
            >
              <summary className="cursor-pointer list-none">
                <h3 className="text-lg md:text-xl font-black text-brand-text leading-tight">
                  {item.question}
                </h3>
              </summary>
              <p className="text-brand-text/70 font-medium leading-relaxed mt-3">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
