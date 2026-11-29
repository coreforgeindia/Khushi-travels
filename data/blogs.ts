export interface BlogTableRow {
  cells: string[];
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  author: string;
  publishedDate: string;
  lastUpdated: string;
  readTime: string;
  image: string;
  imageAlt: string;
  directAnswer: string;
  quickOverview: {
    label: string;
    value: string;
  }[];
  tableSection: {
    heading: string;
    intro: string;
    headers: string[];
    rows: BlogTableRow[];
  };
  practicalSection: {
    heading: string;
    subtopicA: {
      heading: string;
      paragraphs: string[];
    };
    subtopicB: {
      heading: string;
      steps: { title: string; detail: string }[];
    };
  };
  experienceSection: {
    heading: string;
    paragraphs: string[];
    instagramReelUrl?: string;
  };
  faqs: BlogFaqItem[];
  relatedPackage: {
    title: string;
    href: string;
    price: string;
    ctaLabel: string;
  };
  internalLinks: {
    label: string;
    href: string;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "triranga-darshana-one-day-trip-from-bangalore",
    title: "Triranga Darshana from Bangalore: One Day Trip Dates, ₹3,800 Fare & Complete Guide",
    metaTitle: "Triranga Darshana One Day Trip Bangalore | ₹3,800 AC Volvo",
    metaDescription:
      "Book Triranga Darshana one-day pilgrimage from Bangalore at ₹3,800/person by AC Volvo Bus with food included. Visit Adhi, Madhya & Anthya Ranga. Call 9901333113.",
    category: "Pilgrimage Guides",
    author: "Khushi Tours & Travels Team",
    publishedDate: "2026-11-29",
    lastUpdated: "November 2026",
    readTime: "5 min read",
    image: "/images/packages/pilgrimage/triranga-darshana.jpg",
    imageAlt:
      "Triranga Darshana One Day Trip by AC Volvo Bus with Food Included at ₹3,800 per person - Khushi Tours & Travels",
    directAnswer:
      "Triranga Darshana is a sacred one-day pilgrimage from Bangalore covering all three Kaveri river-island Ranganathaswamy temples—Adhi Ranga (Srirangapatna), Madhya Ranga (Shivanasamudra), and Anthya Ranga (Srirangam)—in a single day. Khushi Tours & Travels operates fixed-departure AC Volvo Bus trips with food included at ₹3,800 per person.",
    quickOverview: [
      {
        label: "Three Sacred Shrines",
        value:
          "Adhi Ranga (Srirangapatna), Madhya Ranga (Shivanasamudra), and Anthya Ranga (Srirangam) completed in a single-day circuit.",
      },
      {
        label: "All-Inclusive Tariff",
        value:
          "₹3,800/- per person covering round-trip AC Volvo Bus travel from Bangalore and pure vegetarian food included.",
      },
      {
        label: "Fixed Departure Dates",
        value:
          "December 16, 20, 25, 27 and January 1, 3, 10. Advance seat booking recommended due to limited Volvo seats.",
      },
    ],
    tableSection: {
      heading: "Triranga Darshana Temple Circuit & Package Breakdown",
      intro:
        "Devotees traditionally seek darshan of all three Ranganatha shrines along the Kaveri River between sunrise and sunset. Here is the shrine-by-shrine breakdown covered in our one-day tour:",
      headers: ["Sacred Shrine", "Location", "Deity & Significance", "Package Inclusion"],
      rows: [
        {
          cells: [
            "1. Adhi Ranga",
            "Srirangapatna, Karnataka",
            "Sri Ranganathaswamy Temple (first Kaveri island shrine)",
            "AC Volvo Bus transit + guided darshan stop",
          ],
        },
        {
          cells: [
            "2. Madhya Ranga",
            "Shivanasamudra, Karnataka",
            "Sri Ranganathaswamy Temple (middle Kaveri island shrine)",
            "AC Volvo Bus transit + pure veg meal stop",
          ],
        },
        {
          cells: [
            "3. Anthya Ranga",
            "Srirangam, Tamil Nadu",
            "Sri Ranganathaswamy Temple (grand final Kaveri island shrine)",
            "Interstate permit, tolls & darshan coordination",
          ],
        },
      ],
    },
    practicalSection: {
      heading: "Route Timing, Pickup Advantage & Booking Checklist",
      subtopicA: {
        heading: "How the One-Day Triranga Darshana Schedule Works from Bangalore",
        paragraphs: [
          "Departing early from Bangalore—including convenient coordination for North Bengaluru devotees around Kodigehalli, Vidyaranyapura, Yelahanka, and Hebbal—our AC Volvo Bus takes the Mysuru corridor toward Srirangapatna for Adhi Ranga darshan first.",
          "From Srirangapatna, the coach proceeds to Shivanasamudra for Madhya Ranga darshan and then continues across the Karnataka–Tamil Nadu border to Srirangam for Anthya Ranga darshan before returning to Bangalore. Traveling together in one AC Volvo coach avoids multi-vehicle fatigue and parking delays.",
        ],
      },
      subtopicB: {
        heading: "What to Check Before Booking Your Seat",
        steps: [
          {
            title: "Choose Your Fixed Departure Date",
            detail:
              "Select from the scheduled December (16, 20, 25, 27) or January (1, 3, 10) departure dates, or enquire for private family group bookings via Tempo Traveller or Force Urbania.",
          },
          {
            title: "Verify What ₹3,800/- Per Person Covers",
            detail:
              "Your ₹3,800/- per person fare includes AC Volvo Bus transport, food during the yatra, highway tolls, parking, and interstate permit charges. Personal archana or special darshan tickets at temples are separate.",
          },
          {
            title: "Confirm Boarding & Senior-Friendly Needs",
            detail:
              "Call 9901333113 or 9632721942 at booking time to confirm your Bangalore boarding point and any senior citizen seating preferences.",
          },
        ],
      },
    },
    experienceSection: {
      heading: "Real Yatra Experience with Khushi Tours & Travels",
      paragraphs: [
        "Many families and senior devotees want to complete Adhi Ranga, Madhya Ranga, and Anthya Ranga in one auspicious day without worrying about driving long highway stretches, navigating temple town traffic, or arranging meals on the go.",
        "With our AC Volvo Bus fixed departures, everything from timely temple arrivals to pure vegetarian food is coordinated by our ground team so you can focus completely on darshan and peace of mind.",
      ],
      instagramReelUrl:
        "https://www.instagram.com/reel/DgSQSbApusq/?utm_source=ig_web_button_share_sheet&hvrq=MzRlODBiNWFlZA==",
    },
    faqs: [
      {
        question: "What is the price of the Triranga Darshana one-day package from Bangalore?",
        answer:
          "The Triranga Darshana one-day pilgrimage package from Bangalore is ₹3,800/- per person. This includes round-trip travel in an AC Volvo Bus and pure vegetarian food during the trip.",
      },
      {
        question: "Which three temples are covered in Triranga Darshana?",
        answer:
          "Triranga Darshana covers Adhi Ranga (Sri Ranganathaswamy Temple in Srirangapatna), Madhya Ranga (Sri Ranganathaswamy Temple in Shivanasamudra), and Anthya Ranga (Sri Ranganathaswamy Temple in Srirangam).",
      },
      {
        question: "What are the upcoming travel dates for Triranga Darshana?",
        answer:
          "Scheduled fixed departure dates are December 16, 20, 25, and 27, and January 1, 3, and 10. Call 9901333113 or 9632721942 to reserve your seats early.",
      },
      {
        question: "Is food included in the ₹3,800 Triranga Darshana tour?",
        answer:
          "Yes, food is included in the ₹3,800/- per person Triranga Darshana package along with AC Volvo Bus travel.",
      },
      {
        question: "Can we book a private Tempo Traveller or Urbania for our family for Triranga Darshana?",
        answer:
          "Yes! In addition to individual seats on our AC Volvo Bus fixed departures, Khushi Tours & Travels also offers private 9, 12, 14, and 16-seater Tempo Travellers and Force Urbania rentals for custom family or group Triranga Darshana trips.",
      },
    ],
    relatedPackage: {
      title: "Triranga Darshana One Day Pilgrimage Package",
      href: "/packages/pilgrimage/triranga-darshana/",
      price: "₹3,800 / Person",
      ctaLabel: "View Package Details & Book",
    },
    internalLinks: [
      {
        label: "Triranga Darshana Package",
        href: "/packages/pilgrimage/triranga-darshana/",
      },
      {
        label: "All Pilgrimage Packages",
        href: "/packages/pilgrimage/",
      },
      {
        label: "Travel Guides & Blog Hub",
        href: "/services/luxury-tempo-traveller-blog/",
      },
      {
        label: "Hire Tempo Traveller Bangalore",
        href: "/hire-tempo-traveller-bangalore/",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
