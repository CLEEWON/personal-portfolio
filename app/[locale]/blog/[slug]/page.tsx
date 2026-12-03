import { getPostBySlug, getPostSlugs } from "@/lib/mdx";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAlternates, locales, type Locale } from "@/lib/seo";
import ReactMarkdown from "react-markdown";

// Pre-render semua artikel blog (per locale) pas build time
export async function generateStaticParams() {
  const params: { locale: Locale; slug: string }[] = [];

  for (const locale of locales) {
    for (const slug of getPostSlugs(locale)) {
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
  const post = getPostBySlug(slug, locale);

  if (!post) {
    return {
      title: locale === "id" ? "Artikel Tidak Ditemukan" : "Article Not Found",
    };
  }

  const title = post.meta.title ?? slug;
  const description = post.meta.description;

  return {
    title,
    description,
    alternates: getAlternates(locale, `/blog/${slug}`),
    openGraph: {
      title,
      description,
      url: `/blog/${slug}`,
      siteName: "Charlee Kimlie - Portfolio",
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      type: "article",
      publishedTime: post.meta.date,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

// Halaman proyek me-render isi MDX sebagai teks mentah (tanpa markdown
// renderer), tapi artikel butuh heading, list, dan bold yang tampil
// benar — jadi di sini dipakai react-markdown dengan styling Tailwind
// eksplisit per elemen, bukan class `prose` (plugin typography tidak
// terpasang di proyek ini, jadi class itu tidak berpengaruh).
const mdComponents = {
  h2: ({ node, ...props }: any) => (
    <h2 className="text-2xl font-bold mt-10 mb-4" {...props} />
  ),
  h3: ({ node, ...props }: any) => (
    <h3 className="text-xl font-bold mt-8 mb-3" {...props} />
  ),
  p: ({ node, ...props }: any) => (
    <p className="mb-5 leading-relaxed" {...props} />
  ),
  ul: ({ node, ...props }: any) => (
    <ul className="list-disc pl-6 mb-5 space-y-2" {...props} />
  ),
  ol: ({ node, ...props }: any) => (
    <ol className="list-decimal pl-6 mb-5 space-y-2" {...props} />
  ),
  li: ({ node, ...props }: any) => (
    <li className="leading-relaxed" {...props} />
  ),
  a: ({ node, ...props }: any) => (
    // eslint-disable-next-line jsx-a11y/anchor-has-content
    <a className="text-brand-purple font-medium hover:underline" {...props} />
  ),
  strong: ({ node, ...props }: any) => (
    <strong className="font-bold text-brand-text" {...props} />
  ),
  code: ({ node, ...props }: any) => (
    <code
      className="px-1.5 py-0.5 rounded bg-brand-text/10 text-sm"
      {...props}
    />
  ),
  blockquote: ({ node, ...props }: any) => (
    <blockquote
      className="border-l-4 border-brand-purple pl-4 italic text-brand-text/70 my-6"
      {...props}
    />
  ),
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, locale);

  // Kalau slug nggak ketemu di content/<locale>/blog/, langsung 404
  if (!post) {
    notFound();
  }

  const { meta, content } = post;
  const postUrl = `https://charleesportfolio.vercel.app/${locale}/blog/${slug}`;
  const dateLabel = meta.date
    ? new Date(meta.date).toLocaleDateString(
        locale === "id" ? "id-ID" : "en-US",
        { day: "numeric", month: "long", year: "numeric" }
      )
    : "";
  const tags: string[] = (meta as any).tags ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: meta.title ?? slug,
        description: meta.description,
        url: postUrl,
        datePublished: meta.date,
        inLanguage: locale,
        author: {
          "@type": "Person",
          "@id": "https://charleesportfolio.vercel.app/#charlee",
          name: "Charlee Kimlie",
        },
        keywords: tags.join(", "),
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
            name: "Blog",
            item: `https://charleesportfolio.vercel.app/${locale}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: meta.title ?? slug,
            item: postUrl,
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
      <a
        href={`/${locale}/blog`}
        className="inline-flex items-center gap-2 mb-8 font-bold text-brand-text/60 hover:text-brand-amber transition-colors"
      >
        ← {locale === "id" ? "Kembali ke Blog" : "Back to Blog"}
      </a>

      <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
        {meta.title}
      </h1>

      {dateLabel && (
        <p className="text-brand-text/50 mb-6">{dateLabel}</p>
      )}

      {meta.description && (
        <p className="text-brand-text/70 text-lg mb-6">{meta.description}</p>
      )}

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {tags.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full bg-brand-purple/10 text-brand-purple text-sm font-medium"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="text-brand-text/80">
        <ReactMarkdown components={mdComponents}>{content}</ReactMarkdown>
      </div>

      <div className="mt-12 pt-8 border-t border-brand-text/10">
        <a
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-2 font-bold text-brand-text/60 hover:text-brand-amber transition-colors"
        >
          ← {locale === "id" ? "Kembali ke Blog" : "Back to Blog"}
        </a>
      </div>
    </article>
  );
}
