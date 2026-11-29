import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BLOG_POSTS } from "@/data/blogs";
import { getAssetPath } from "@/lib/assets";
import { DEFAULT_OG_IMAGE, getOpenGraphImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Travel Guides & Pilgrimage Blog | Khushi Travels Bangalore",
  description:
    "Read pilgrimage itineraries, tempo traveller fare guides, and South India road trip tips from Khushi Tours & Travels Bangalore.",
  alternates: {
    canonical: "https://khushitravel.in/blog/",
  },
  openGraph: {
    title: "Travel Guides & Pilgrimage Blog | Khushi Travels Bangalore",
    description:
      "Read pilgrimage itineraries, tempo traveller fare guides, and South India road trip tips from Khushi Tours & Travels Bangalore.",
    url: "https://khushitravel.in/blog/",
    siteName: "Khushi Travels",
    type: "website",
    images: [getOpenGraphImage("Khushi Travels Blog & Travel Guides")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel Guides & Pilgrimage Blog | Khushi Travels Bangalore",
    description:
      "Read pilgrimage itineraries, tempo traveller fare guides, and South India road trip tips from Khushi Tours & Travels Bangalore.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Khushi Travels Journal & Travel Guides",
    description:
      "Pilgrimage guides, tempo traveller fare breakdowns, and group travel itineraries from Bangalore.",
    url: "https://khushitravel.in/blog/",
    publisher: {
      "@type": "Organization",
      name: "Khushi Tours & Travels",
      url: "https://khushitravel.in/",
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `https://khushitravel.in/blog/${post.slug}/`,
      datePublished: post.publishedDate,
      dateModified: post.publishedDate,
      author: {
        "@type": "Organization",
        name: post.author,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-slate-50">
        <section
          className="relative flex min-h-[420px] items-center pt-28 pb-14 text-center overflow-hidden"
          style={{
            background: `linear-gradient(to bottom, rgba(26,54,93,0.94), rgba(26,54,93,0.88), rgba(26,54,93,0.98)), url('${getAssetPath(
              "/images/hero-bg.webp"
            )}') center/cover no-repeat`,
          }}
        >
          <div className="container-custom max-w-4xl relative z-10">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Travel Guides & Blog", href: "/blog/" },
              ]}
            />
            <span className="text-brand-amber font-bold text-xs uppercase tracking-widest block mt-4 mb-3">
              Travel Insights &amp; Pilgrimage Guides
            </span>
            <h1 className="font-heading text-h1 text-white font-bold mb-4 text-balance">
              Khushi Travels Blog &amp; Route Guides
            </h1>
            <p className="text-gray-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Practical South India pilgrimage itineraries, fixed-departure tour updates, and group transport guides from our Bengaluru operations team.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container-custom max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col"
                >
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="block aspect-square bg-[#071f3b] overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getAssetPath(post.image)}
                      alt={post.imageAlt}
                      className="w-full h-full object-contain hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-amber-700 font-semibold mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200">
                          {post.category}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500">{post.lastUpdated}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500">{post.readTime}</span>
                      </div>
                      <h2 className="font-heading text-xl font-bold text-[#1a365d] mb-3 leading-snug">
                        <Link
                          href={`/blog/${post.slug}/`}
                          className="hover:text-amber-600 transition-colors"
                        >
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-gray-600 leading-relaxed mb-5">
                        {post.directAnswer}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <Link
                        href={`/blog/${post.slug}/`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:text-amber-700"
                      >
                        Read Full Guide →
                      </Link>
                      <Link
                        href={post.relatedPackage.href}
                        className="text-xs font-semibold text-[#1a365d] hover:underline"
                      >
                        View Package ({post.relatedPackage.price})
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
