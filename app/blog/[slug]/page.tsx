import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { getAssetPath } from "@/lib/assets";
import {
  createSeoTitle,
  DEFAULT_OG_IMAGE,
  getOpenGraphImage,
  limitMetaDescription,
} from "@/lib/seo";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getBlogBySlug(params.slug);
  if (!post) {
    return { title: "Article Not Found | Khushi Travels" };
  }

  const title = createSeoTitle(post.metaTitle);
  const description = limitMetaDescription(post.metaDescription);
  const url = `https://khushitravel.in/blog/${post.slug}/`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Khushi Travels",
      type: "article",
      images: [getOpenGraphImage(post.title)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogBySlug(params.slug);
  if (!post) {
    notFound();
  }

  const pageUrl = `https://khushitravel.in/blog/${post.slug}/`;

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `https://khushitravel.in${post.image}`,
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    author: {
      "@type": "Organization",
      name: post.author,
      url: "https://khushitravel.in/",
    },
    publisher: {
      "@type": "Organization",
      name: "Khushi Tours & Travels",
      url: "https://khushitravel.in/",
      logo: {
        "@type": "ImageObject",
        url: "https://khushitravel.in/images/optimized/khushi-travels-logo-black.webp",
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const whatsappUrl = `https://wa.me/919901333113?text=${encodeURIComponent(
    `Hi Khushi Travels, I read your guide on "${post.title}" and want to enquire about booking.`
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="min-h-screen bg-slate-50">
        {/* Hero */}
        <section
          className="relative flex min-h-[440px] items-center pt-28 pb-14 text-left overflow-hidden"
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
                { label: "Blog", href: "/blog/" },
                { label: post.category, href: `/blog/${post.slug}/` },
              ]}
            />

            <div className="mt-5 mb-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-amber-300">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30">
                {post.category}
              </span>
              <span>Last Updated: {post.lastUpdated}</span>
              <span>•</span>
              <span>By: {post.author}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-5 text-balance">
              {post.title}
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-3xl">
              {post.directAnswer}
            </p>
          </div>
        </section>

        {/* Article Body */}
        <article className="py-12 sm:py-16">
          <div className="container-custom max-w-4xl space-y-10">
            {/* Quick Overview */}
            <section className="bg-amber-50/70 border-l-4 border-brand-amber rounded-r-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1a365d] mb-4">
                Quick Overview / Key Takeaways
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-gray-800">
                {post.quickOverview.map((item) => (
                  <li key={item.label} className="leading-relaxed">
                    <strong className="text-[#1a365d]">{item.label}:</strong>{" "}
                    {item.value}
                  </li>
                ))}
              </ul>
            </section>

            {/* Featured Flyer / Package Visual + Direct Package Mapping */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#071f3b]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={getAssetPath(post.image)}
                      alt={post.imageAlt}
                      className="w-full h-auto object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="md:col-span-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    Official Fixed Departure Package
                  </span>
                  <h2 className="font-heading text-2xl font-bold text-[#1a365d]">
                    {post.relatedPackage.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Book your seat directly on our official pilgrimage package page. AC Volvo Bus from Bangalore, pure vegetarian food included, and ₹3,800/- per person all-inclusive tariff.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href={post.relatedPackage.href}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-amber text-white font-heading font-bold text-sm shadow-md hover:shadow-lg transition-all"
                    >
                      {post.relatedPackage.ctaLabel} →
                    </Link>
                    <a
                      href="tel:+919901333113"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1a365d] text-white font-heading font-bold text-sm hover:opacity-95 transition-all"
                    >
                      Call 99013 33113
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* H2 Section 1: Table */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-2xl font-bold text-[#1a365d] mb-3">
                {post.tableSection.heading}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                {post.tableSection.intro}
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1a365d] text-white">
                      {post.tableSection.headers.map((header) => (
                        <th key={header} className="py-3 px-4 font-heading font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {post.tableSection.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50">
                        {row.cells.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3.5 px-4 ${
                              cIdx === 0 ? "font-bold text-[#1a365d]" : "text-gray-700"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* H2 Section 2: Practical Details */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="font-heading text-2xl font-bold text-[#1a365d]">
                {post.practicalSection.heading}
              </h2>

              <div className="space-y-3">
                <h3 className="font-heading text-lg font-bold text-[#1a365d]">
                  {post.practicalSection.subtopicA.heading}
                </h3>
                {post.practicalSection.subtopicA.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="space-y-4 pt-2">
                <h3 className="font-heading text-lg font-bold text-[#1a365d]">
                  {post.practicalSection.subtopicB.heading}
                </h3>
                <ol className="space-y-3">
                  {post.practicalSection.subtopicB.steps.map((step, idx) => (
                    <li
                      key={step.title}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm sm:text-base text-gray-700"
                    >
                      <strong className="text-[#1a365d]">
                        {idx + 1}. {step.title}:
                      </strong>{" "}
                      {step.detail}
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* H2 Section 3: Real Trip / Fleet Experience */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-heading text-2xl font-bold text-[#1a365d]">
                {post.experienceSection.heading}
              </h2>
              {post.experienceSection.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {post.experienceSection.instagramReelUrl && (
                <div className="pt-2">
                  <a
                    href={post.experienceSection.instagramReelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-amber-700 hover:underline"
                  >
                    Watch Triranga Darshana Package Reel on Instagram →
                  </a>
                </div>
              )}
            </section>

            {/* Internal Mapping Links */}
            <section className="bg-slate-100 rounded-3xl p-6 sm:p-8 border border-slate-200">
              <h2 className="font-heading text-lg font-bold text-[#1a365d] mb-4">
                Related Packages &amp; Booking Pages
              </h2>
              <div className="flex flex-wrap gap-3">
                {post.internalLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-[#1a365d] hover:border-amber-400 hover:text-amber-700 transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </section>

            {/* Book Your Trip CTA */}
            <section className="bg-gradient-to-br from-[#1a365d] to-[#0f2442] text-white rounded-3xl p-6 sm:p-10 shadow-lg">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-3">
                Book Your Trip with Khushi Tours &amp; Travels
              </h2>
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                Reserve your seats for the Triranga Darshana One Day Trip (₹3,800/- per person, AC Volvo Bus, Food Included) or request a private Tempo Traveller / Force Urbania for your family.
              </p>
              <div className="space-y-2 text-sm text-gray-200 mb-6">
                <div>
                  <strong className="text-amber-300">Call / WhatsApp:</strong>{" "}
                  <a href="tel:+919901333113" className="underline hover:text-white">
                    +91 99013 33113
                  </a>{" "}
                  |{" "}
                  <a href="tel:+919632721942" className="underline hover:text-white">
                    +91 96327 21942
                  </a>
                </div>
                <div>
                  <strong className="text-amber-300">Location:</strong> Ground Floor No: 2, Kodigehalli Main Road, Near Railway Station, Vidyaranyapura / Virupakshapura, Bengaluru, Karnataka 560097
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm transition-colors"
                >
                  Enquire on WhatsApp
                </a>
                <Link
                  href={post.relatedPackage.href}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full gradient-amber text-white font-bold text-sm transition-all"
                >
                  Open Triranga Darshana Package
                </Link>
              </div>
            </section>
          </div>
        </article>

        {/* FAQ Section */}
        <FAQAccordion items={post.faqs} />
      </main>
    </>
  );
}
