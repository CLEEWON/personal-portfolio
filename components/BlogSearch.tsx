"use client";

import { useState } from "react";
import Link from "next/link";

export interface BlogSearchPost {
  slug: string;
  title: string;
  description?: string;
  dateLabel: string;
  tags: string[];
}

export default function BlogSearch({
  posts,
  locale,
}: {
  posts: BlogSearchPost[];
  locale: string;
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = q
    ? posts.filter((p) =>
        [p.title, p.description ?? "", p.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : posts;

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={
          locale === "id" ? "Cari artikel..." : "Search articles..."
        }
        aria-label={locale === "id" ? "Cari artikel" : "Search articles"}
        className="w-full mb-2 px-4 py-3 rounded-xl border border-brand-text/15 bg-brand-text/5 text-brand-text placeholder:text-brand-text/40 outline-none focus:border-brand-purple"
      />
      {q && (
        <p className="text-sm text-brand-text/50 mb-6">
          {locale === "id"
            ? `${filtered.length} artikel ditemukan untuk "${query}"`
            : `${filtered.length} article(s) found for "${query}"`}
        </p>
      )}

      {filtered.length === 0 ? (
        <p className="text-brand-text/60">
          {locale === "id"
            ? "Tidak ada artikel yang cocok."
            : "No matching articles."}
        </p>
      ) : (
        <ul className="space-y-8">
          {filtered.map((post) => (
            <li
              key={post.slug}
              className="border-b border-brand-text/10 pb-8"
            >
              <p className="text-sm text-brand-text/50 mb-2">
                {post.dateLabel}
              </p>
              <Link
                href={`/${locale}/blog/${post.slug}`}
                className="text-2xl font-bold hover:text-brand-purple transition-colors"
              >
                {post.title}
              </Link>
              {post.description && (
                <p className="text-brand-text/70 mt-2">{post.description}</p>
              )}
              <Link
                href={`/${locale}/blog/${post.slug}`}
                className="inline-block mt-3 font-bold text-brand-purple hover:underline"
              >
                {locale === "id" ? "Baca Selengkapnya →" : "Read More →"}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
