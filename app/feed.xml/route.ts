import { getAllPosts } from "@/lib/mdx";

const baseUrl = "https://charleesportfolio.vercel.app";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  // Satu feed untuk kedua bahasa, terbaru dulu
  const posts = (["id", "en"] as const)
    .flatMap((locale) =>
      getAllPosts(locale).map((post) => ({ ...post, locale }))
    )
    .sort((a, b) => (b.meta.date ?? "").localeCompare(a.meta.date ?? ""));

  const items = posts
    .map((post) => {
      const url = `${baseUrl}/${post.locale}/blog/${post.slug}`;
      const pubDate = post.meta.date
        ? new Date(post.meta.date).toUTCString()
        : new Date().toUTCString();
      return `    <item>
      <title>${escapeXml(post.meta.title ?? post.slug)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.meta.description ?? "")}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog Charlee Kimlie</title>
    <link>${baseUrl}/id/blog</link>
    <description>Artikel dan catatan Charlee Kimlie tentang membangun aplikasi web dengan Laravel, Next.js, dan React.</description>
    <language>id</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
