import { getAllPosts } from "@/lib/mdx";
import type { Metadata } from "next";
import { getAlternates, type Locale } from "@/lib/seo";
import BlogSearch from "@/components/BlogSearch";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const description =
    locale === "id"
      ? "Artikel dan catatan Charlee Kimlie tentang membangun aplikasi web dengan Laravel, Next.js, dan React — dari studi kasus proyek nyata di Cianjur."
      : "Articles and notes by Charlee Kimlie on building web applications with Laravel, Next.js, and React — from real project case studies in Cianjur.";

  return {
    title: "Blog",
    description,
    alternates: {
      ...getAlternates(locale, "/blog"),
      types: { "application/rss+xml": "/feed.xml" },
    },
    openGraph: {
      title: "Blog | Charlee Kimlie - Web Developer",
      description,
      url: "/blog",
      siteName: "Charlee Kimlie - Portfolio",
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Blog | Charlee Kimlie - Web Developer",
      description,
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const posts = getAllPosts(locale);
  const baseUrl = "https://charleesportfolio.vercel.app";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${baseUrl}/${locale}/blog#blog`,
    name: locale === "id" ? "Blog Charlee Kimlie" : "Charlee Kimlie's Blog",
    url: `${baseUrl}/${locale}/blog`,
    inLanguage: locale,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.meta.title ?? p.slug,
      url: `${baseUrl}/${locale}/blog/${p.slug}`,
      datePublished: p.meta.date,
    })),
  };

  const formatDate = (d?: string) =>
    d
      ? new Date(d).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "";

  return (
    <div className="py-10 max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
        Blog
      </h1>
      <p className="text-brand-text/70 text-lg mb-4">
        {locale === "id"
          ? "Artikel dan catatan tentang membangun aplikasi web — dari studi kasus proyek nyata."
          : "Articles and notes on building web applications — from real project case studies."}
      </p>
      <a
        href="/feed.xml"
        className="inline-block mb-10 text-sm font-bold text-brand-purple hover:underline"
      >
        {locale === "id" ? "Ikuti via RSS →" : "Follow via RSS →"}
      </a>

      {posts.length === 0 ? (
        <p className="text-brand-text/60">
          {locale === "id" ? "Belum ada artikel." : "No articles yet."}
        </p>
      ) : (
        <BlogSearch
          locale={locale}
          posts={posts.map((post) => ({
            slug: post.slug,
            title: post.meta.title ?? post.slug,
            description: post.meta.description,
            dateLabel: formatDate(post.meta.date),
            tags: post.meta.tags ?? [],
          }))}
        />
      )}
    </div>
  );
}
