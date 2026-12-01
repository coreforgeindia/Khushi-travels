import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SPECIAL_DEPARTURE_PACKAGES } from "@/data/packages";
import PackageBreadcrumbs from "@/components/packages/PackageBreadcrumbs";
import PackageCategoryHeader from "@/components/packages/PackageCategoryHeader";
import PackageGrid from "@/components/packages/PackageGrid";
import PackageEnquiryCTA from "@/components/packages/PackageEnquiryCTA";
import { getAssetPath } from "@/lib/assets";
import { getOpenGraphImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Special Packages from Bangalore | Khushi Travels",
  description:
    "Explore Special fixed-departure packages from Khushi Travels, featuring our One Day Triranga Darshana pilgrimage by AC Volvo Bus with food included at ₹3,800/- per person.",
  alternates: {
    canonical: "https://khushitravel.in/packages/special/",
  },
  openGraph: {
    title: "Special Packages from Bangalore | Khushi Travels",
    description:
      "Explore Special fixed-departure packages from Khushi Travels, including the One Day Triranga Darshana pilgrimage at ₹3,800/- per person.",
    url: "https://khushitravel.in/packages/special/",
    siteName: "Khushi Travels",
    type: "website",
    images: [
      getOpenGraphImage(
        "Special group tour packages from Khushi Travels",
        "https://khushitravel.in/images/packages/pilgrimage/triranga-darshana.jpg"
      ),
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Special Packages from Bangalore | Khushi Travels",
    description:
      "Explore Special fixed-departure group packages including the One Day Triranga Darshana pilgrimage.",
    images: ["https://khushitravel.in/images/packages/pilgrimage/triranga-darshana.jpg"],
  },
};

export default function SpecialOffersPackagesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Special Tour Packages from Khushi Travels",
    description:
      "Special fixed-departure and seasonal packages offered by Khushi Travels.",
    itemListElement: SPECIAL_DEPARTURE_PACKAGES.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: pkg.title,
      url: pkg.href
        ? `https://khushitravel.in${pkg.href}`
        : `https://khushitravel.in/packages/special/${pkg.slug}/`,
      description: pkg.description,
    })),
  };

  const whatsappTrirangaUrl =
    "https://wa.me/919901333113?text=Hello%20Khushi%20Travels%2C%20I%20want%20to%20book%20seats%20for%20the%20Triranga%20Darshana%20One%20Day%20Trip%20(AC%20Volvo%20Bus%2C%20Food%20Included%2C%20%E2%82%B93%2C800%2F-%20per%20person).";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-slate-50">
        <PackageCategoryHeader
          eyebrow="Seasonal & Fixed Departures"
          title="Special Packages"
          description="Curated special fixed-departure group tours with AC Volvo coach travel, meals, and guided darshan bundled into transparent per-person pricing."
          activeCategory="exclusive"
          count={SPECIAL_DEPARTURE_PACKAGES.length}
        />

        <div className="container-custom py-8">
          <PackageBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tour Packages", href: "/packages/" },
              { label: "Special Packages", href: "/packages/special/" },
            ]}
          />

          {/* Featured Special Package: Triranga Darshana */}
          <div className="relative mt-6 mb-12 bg-gradient-to-br from-[#1a365d] via-[#1a365d] to-[#0b1626] rounded-3xl overflow-hidden shadow-xl border border-amber-500/30 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950">
                    Fixed Departure Pilgrimage
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-amber-300 border border-white/15">
                    Dec 16, 20, 25, 27 • Jan 1, 3, 10
                  </span>
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  Triranga Darshana &mdash;{" "}
                  <span className="text-amber-400">
                    One Day Trip
                  </span>
                </h2>

                <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                  Visit Adhi Ranga (Srirangapatna), Madhya Ranga (Shivanasamudra), and Anthya Ranga (Srirangam) in one sacred day from Bangalore by AC Volvo Bus with pure vegetarian food included at{" "}
                  <strong className="text-amber-300">
                    ₹3,800/- Per Person
                  </strong>
                  .
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                  <div className="bg-white/10 rounded-xl p-3 border border-white/10 text-center">
                    <div className="text-amber-400 font-semibold text-base sm:text-lg">
                      ₹3,800/-
                    </div>
                    <div className="text-[11px] text-gray-300">Per Person</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3 border border-white/10 text-center">
                    <div className="text-amber-400 font-semibold text-base sm:text-lg">
                      One Day
                    </div>
                    <div className="text-[11px] text-gray-300">3 Ranga Shrines</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3 border border-white/10 text-center col-span-2 sm:col-span-1">
                    <div className="text-amber-400 font-semibold text-base sm:text-lg">
                      AC Volvo Bus
                    </div>
                    <div className="text-[11px] text-gray-300">Food Included</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <Link
                    href="/packages/pilgrimage/triranga-darshana/"
                    className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-lg hover:scale-[1.02]"
                  >
                    <span>Explore Triranga Darshana Details</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <a
                    href={whatsappTrirangaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors shadow-md"
                  >
                    Book on WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Link
                  href="/packages/pilgrimage/triranga-darshana/"
                  className="block relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getAssetPath("/images/packages/pilgrimage/triranga-darshana.jpg")}
                    alt="Triranga Darshana One Day Trip by AC Volvo Bus with Food Included at ₹3,800 per person"
                    className="w-full h-full object-contain"
                    loading="eager"
                    width={1024}
                    height={1024}
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Grid of Special Packages */}
          <div className="mb-16">
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1a365d] mb-6">
              All Special Packages
            </h3>
            <PackageGrid packages={SPECIAL_DEPARTURE_PACKAGES} />
          </div>

          <div className="mb-16">
            <PackageEnquiryCTA
              packageTitle="Triranga Darshana or Custom Group Package"
              duration="One Day Trip or Custom"
            />
          </div>
        </div>
      </main>
    </>
  );
}

