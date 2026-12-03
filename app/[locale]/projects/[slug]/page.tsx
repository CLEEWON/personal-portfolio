import { getProjectBySlug, getProjectSlugs } from "@/lib/mdx";
import { getDictionary } from "@/lib/dictionary";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAlternates, locales, type Locale } from "@/lib/seo";

// Pre-render semua halaman project (per locale) pas build time
export async function generateStaticParams() {
  const params: { locale: Locale; slug: string }[] = [];

  for (const locale of locales) {
    const slugs = getProjectSlugs(locale);
    for (const slug of slugs) {
      params.push({ locale, slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug, locale);

  if (!project) {
    return {
      title: locale === "id" ? "Proyek Tidak Ditemukan" : "Project Not Found",
    };
  }

  const title = project.meta.title ?? slug;
  const description = project.meta.description;
  // Frontmatter menyimpan image sebagai "images/projects/..." (tanpa slash di depan),
  // normalisasi ke "/images/..." supaya Next.js dan OG resolver dapat URL absolut yang benar.
  const imagePath = project.meta.image
    ? `/${project.meta.image.replace(/^\/+/, "")}`
    : undefined;

  return {
    title,
    description,
    alternates: getAlternates(locale, `/projects/${slug}`),
    openGraph: {
      title,
      description,
      url: `/projects/${slug}`,
      siteName: "Charlee Kimlie - Portfolio",
      images: imagePath
        ? [
            {
              url: imagePath,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : undefined,
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imagePath ? [imagePath] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug, locale);

  // Kalau slug nggak ketemu di content/<locale>/, langsung 404 —
  // jangan biarin halaman kosong atau nge-render apa-apa secara diam-diam
  if (!project) {
    notFound();
  }

  const dict = (await getDictionary(locale)) as any;
  const labels = dict?.projects?.drawer ?? {};
  const { meta, content } = project;

  // Frontmatter MDX memakai key `tags` / `link` / `github`,
  // sedangkan interface lama memakai `tech` / `liveUrl` / `githubUrl` —
  // dukung keduanya supaya chip teknologi dan tombol Live/Source benar-benar tampil.
  const tags: string[] = (meta as any).tags ?? meta.tech ?? [];
  const liveUrl: string | undefined =
    (meta as any).link ?? meta.liveUrl ?? undefined;
  const githubUrl: string | undefined =
    (meta as any).github ?? meta.githubUrl ?? undefined;
  const imageUrl = meta.image
    ? `https://charleesportfolio.vercel.app/${meta.image.replace(/^\/+/, "")}`
    : undefined;
  // Path gambar di frontmatter ditulis "images/..." tanpa slash di depan.
  // Tanpa slash, browser menyelesaikannya relatif terhadap URL halaman,
  // jadi di /id/projects/<slug> gambarnya jadi /id/projects/images/... (404).
  // Pakai path absolut supaya benar di semua halaman.
  const imageSrc = meta.image
    ? `/${meta.image.replace(/^\/+/, "")}`
    : undefined;
  const projectUrl = `https://charleesportfolio.vercel.app/${locale}/projects/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${projectUrl}#project`,
        name: meta.title ?? slug,
        description: meta.description,
        url: projectUrl,
        image: imageUrl,
        inLanguage: locale,
        author: {
          "@type": "Person",
          "@id": "https://charleesportfolio.vercel.app/#charlee",
          name: "Charlee Kimlie",
        },
        about: tags,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "id" ? "Beranda" : "Home",
            item: `https://charleesportfolio.vercel.app/${locale}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: locale === "id" ? "Proyek" : "Projects",
            item: `https://charleesportfolio.vercel.app/${locale}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: meta.title ?? slug,
            item: projectUrl,
          },
        ],
      },
    ],
  };

  return (
    <article className="py-10 max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Tautan kembali ke daftar proyek (Fix 24: internal link) */}
      <a
        href={`/${locale}/projects`}
        className="inline-flex items-center gap-2 mb-8 font-bold text-brand-text/60 hover:text-brand-amber transition-colors"
      >
        ← {locale === "id" ? "Kembali ke Semua Proyek" : "Back to All Projects"}
      </a>

      <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
        {meta.title}
      </h1>

      {imageSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSrc}
          alt={meta.title ?? slug}
          className="w-full rounded-xl mb-6"
        />
      )}

      {meta.description && (
        <p className="text-brand-text/70 text-lg mb-6">{meta.description}</p>
      )}

      {tags.length > 0 && (
        <div className="mb-8">
          <p className="text-sm font-semibold mb-2">{labels.techStack}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((t: string) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full bg-brand-purple/10 text-brand-purple text-sm font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-4 mb-10">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-brand-purple text-white font-medium"
          >
            {labels.viewLive}
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg border border-brand-purple text-brand-purple font-medium"
          >
            {labels.sourceCode}
          </a>
        )}
      </div>

      {/* CATATAN: ini masih render teks mentah dari body MDX (whitespace-pre-wrap).
          Belum ada markdown renderer, jadi heading/bold/list di body .mdx
          belum bakal ke-render sebagai format, cuma teks polos.
          Kalau mau itu jalan beneran, tambahin library kayak react-markdown nanti. */}
      <div className="prose prose-invert whitespace-pre-wrap text-brand-text/80">
        {content}
      </div>

      {/* Tautan kembali ke daftar proyek (Fix 24: internal link) */}
      <div className="mt-12 pt-8 border-t border-brand-text/10">
        <a
          href={`/${locale}/projects`}
          className="inline-flex items-center gap-2 font-bold text-brand-text/60 hover:text-brand-amber transition-colors"
        >
          ← {locale === "id" ? "Kembali ke Semua Proyek" : "Back to All Projects"}
        </a>
      </div>
    </article>
  );
}

