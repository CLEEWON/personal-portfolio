import Hero from "@/components/Hero"; 
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects"; // <-- Import Komponen Projects Baru
import Services from "@/components/Services";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import { getAllProjects } from "@/lib/mdx";
import { getDictionary } from "@/lib/dictionary";
import type { Metadata } from "next";
import { getAlternates, type Locale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<Locale, string> = {
    id: "Charlee Kimlie - Fullstack Web Developer di Cianjur | Portfolio Laravel & Next.js",
    en: "Charlee Kimlie - Fullstack Web Developer in Cianjur | Laravel & Next.js Portfolio",
  };

  const descriptions: Record<Locale, string> = {
    id: "Portofolio Charlee Kimlie, Fullstack Web Developer di Cianjur, Indonesia. Membangun aplikasi web fungsional dan user-centric dengan Laravel 11, Next.js, React & MySQL - sistem payroll & HRIS, website desa, dan POS.",
    en: "Portfolio of Charlee Kimlie, Fullstack Web Developer in Cianjur, Indonesia. Building functional, interactive, and user-centric web applications with Laravel 11, Next.js, React & MySQL - payroll & HRIS systems, village websites, and POS.",
  };

  return {
    // absolute: judul ini dipakai persis seperti tertulis, tanpa ditempeli
    // template dari layout. Sebelumnya judul string di sini menimpa
    // default layout (Fix 1) sehingga <title> live tetap judul lama
    // tanpa nama "Kimlie" dan tanpa "Cianjur".
    title: { absolute: titles[locale] },
    description: descriptions[locale],
    alternates: getAlternates(locale, ""),
  };
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale || "id";
  
  const dict = (await getDictionary(locale)) as any;
  const projects = getAllProjects(locale);
 
  return (
    <div className="space-y-28 pb-20">
      {/* 1. Hero / Home Section */}
      {dict?.hero && <Hero dict={dict.hero} />}

      {/* 2. About Me Section */}
      {dict?.about && <About dict={dict.about} />}

      {/* 3. Skills Section */}
      {dict?.skills && <Skills dict={dict.skills} />}

      {/* 4. Certificates Section */}
      {dict?.certificates && <Certificates dict={dict.certificates} />}

      {/* 5. Experience Section */}
      {dict?.experience && <Experience dict={dict.experience} />}

      {/* 6. Projects Section */}
      {/* Kita passing dict khusus proyek dan array data projects-nya */}
      {dict?.projects && <Projects dict={dict.projects} projects={projects} locale={locale} />}

      {/* 7. Services Section */}
      {dict?.services && <Services dict={dict.services} />}

      {/* 8. FAQ Section */}
      {dict?.faq && <Faq dict={dict.faq} />}

      {/* 9. Contact Section */}
      {dict?.contact && <Contact dict={dict.contact} />}
    </div>
  );
}

