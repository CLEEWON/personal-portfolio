// components/JsonLd.tsx — render on the homepage
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://charleesportfolio.vercel.app/id/#profile",
        mainEntity: { "@id": "https://charleesportfolio.vercel.app/#charlee" },
      },
      {
        "@type": "Person",
        "@id": "https://charleesportfolio.vercel.app/#charlee",
        name: "Charlee Kimlie",
        url: "https://charleesportfolio.vercel.app/id",
        image: "https://charleesportfolio.vercel.app/images/hero1.jpeg",
        jobTitle: "Fullstack Web Developer",
        description:
          "Fullstack Web Developer di Cianjur yang membangun aplikasi web dengan Laravel 11, Next.js, React dan MySQL.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cianjur",
          addressCountry: "ID",
        },
        knowsAbout: [
          "Laravel",
          "Next.js",
          "React",
          "TypeScript",
          "MySQL",
          "PostgreSQL",
          "Tailwind CSS",
        ],
        sameAs: [
          "https://github.com/CLEEWON",
          "https://www.instagram.com/charleekimlie",
          "https://www.linkedin.com/in/charlee-kimlie-767a16379",
        ],
      },
      {
        "@type": "WebSite",
        url: "https://charleesportfolio.vercel.app/",
        name: "Charlee Kimlie - Portfolio",
        inLanguage: ["id", "en"],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
