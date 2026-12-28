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
        label: "Spiritual Maha Yatra (6N/7D)",
        href: "/packages/pilgrimage/spiritual-maha-yatra/",
      },
      {
        label: "Spiritual Maha Yatra Guide",
        href: "/blog/spiritual-maha-yatra-south-india-temple-tour-from-bangalore/",
      },
      {
        label: "12 Jyotirlinga Yatra Guide",
        href: "/blog/12-jyotirlinga-yatra-from-bangalore-guide/",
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
  {
    slug: "spiritual-maha-yatra-south-india-temple-tour-from-bangalore",
    title: "Spiritual Maha Yatra from Bangalore (12 Feb 2027): 6N/7D South India Temple Tour & ₹21,999 Fare",
    metaTitle: "Spiritual Maha Yatra Bangalore | 6N/7D ₹21,999 AC Volvo Tour",
    metaDescription:
      "Book Spiritual Maha Yatra starting 12 Feb 2027 (6 Nights / 7 Days) at ₹21,999/person. Panchabhoota Linga, 9 Navagraha, Nava Tirupati, Rameswaram & Kanyakumari.",
    category: "Pilgrimage Guides",
    author: "Khushi Tours & Travels Team",
    publishedDate: "2026-12-28",
    lastUpdated: "December 2026",
    readTime: "6 min read",
    image: "/images/packages/pilgrimage/spiritual-maha-yatra.webp",
    imageAlt:
      "Spiritual Maha Yatra South India Temple Tour starting 12 February 2027, 6 Nights 7 Days at ₹21,999 per person - Khushi Tour & Travels",
    directAnswer:
      "Spiritual Maha Yatra is a 6 Nights / 7 Days fixed-departure South India pilgrimage from Bangalore starting 12 February 2027 at ₹21,999 per person. Operated by Khushi Tour & Travels in an AC Volvo Bus with pushback seats, it includes AC rooms, daily Breakfast, Lunch & Dinner, and darshan across Panchabhoota Linga, 9 Navagraha, Nava Tirupati, Rameswaram & Dhanushkodi, and Kanyakumari Amman Temple.",
    quickOverview: [
      {
        label: "Departure & Duration",
        value:
          "Starting 12 February 2027 for 6 Nights / 7 Days from Bangalore with senior-friendly pacing.",
      },
      {
        label: "All-Inclusive Tariff",
        value:
          "₹21,999 per person covering Volvo Bus Transport (AC & Pushback Seats), AC Rooms (Comfortable Stay), and daily Breakfast, Lunch & Dinner.",
      },
      {
        label: "5 Sacred Temple Circuits",
        value:
          "Panchabhoota Linga Temples, 9 Navagraha Temples, Nava Tirupati Temples, Rameswaram & Dhanushkodi, and Kanyakumari Amman Temple.",
      },
    ],
    tableSection: {
      heading: "Spiritual Maha Yatra 5-Circuit Darshan & Inclusions",
      intro:
        "This 7-day South India sacred circuit combines five of the most revered Shiva, Vishnu, Navagraha, and Shakti pilgrimage destinations into one seamless AC Volvo Bus journey:",
      headers: ["Sacred Circuit", "Key Destinations", "Spiritual Significance", "Included in ₹21,999"],
      rows: [
        {
          cells: [
            "1. Panchabhoota Linga Temples",
            "Kanchipuram, Tiruvannamalai, Chidambaram, Trichy",
            "Sacred temples representing Earth, Fire, Space & Water elements of Shiva",
            "AC Volvo Bus + AC Rooms + Meals",
          ],
        },
        {
          cells: [
            "2. 9 Navagraha Temples",
            "Kumbakonam & Mayiladuthurai belt, Tamil Nadu",
            "Complete nine-planet shrine circuit for peace and graha dosha parihara",
            "Guided circuit transfers + Meals",
          ],
        },
        {
          cells: [
            "3. Nava Tirupati Temples",
            "Thoothukudi / Tirunelveli, Tamil Nadu",
            "Nine sacred Vishnu shrines along the Thamirabarani river",
            "AC Volvo transit + Coordinator support",
          ],
        },
        {
          cells: [
            "4. Rameswaram & Dhanushkodi",
            "Rameswaram Island, Tamil Nadu",
            "Ramanathaswamy Jyotirlinga, 22 sacred theerthams & Dhanushkodi",
            "AC Room Stay + Breakfast, Lunch & Dinner",
          ],
        },
        {
          cells: [
            "5. Kanyakumari Amman Temple",
            "Kanyakumari, Tamil Nadu",
            "Bhagavathy Amman Temple & Triveni Sangam coastal darshan",
            "Return AC Volvo Bus to Bangalore",
          ],
        },
      ],
    },
    practicalSection: {
      heading: "Departure Schedule, Coach Comfort & Booking Checklist",
      subtopicA: {
        heading: "Why Travel by AC Volvo Bus with Pushback Seats for a 7-Day South India Yatra?",
        paragraphs: [
          "Covering Tamil Nadu's temple belts—from Kanchipuram and Kumbakonam down to Rameswaram, Nava Tirupati, and Kanyakumari—involves over 2,000 km of highway and temple-town driving. Booking individual cabs or trains between 20+ temples is exhausting, especially for senior citizens.",
          "Our Spiritual Maha Yatra departs Bangalore on 12 February 2027 in a dedicated AC Volvo Bus with pushback seats, paired with comfortable AC hotel rooms and freshly served Breakfast, Lunch, and Dinner every day so families can focus purely on darshan.",
        ],
      },
      subtopicB: {
        heading: "3 Steps to Reserve Your Spiritual Maha Yatra Seats",
        steps: [
          {
            title: "Confirm Seats for the 12 February 2027 Departure",
            detail:
              "Fixed-departure AC Volvo seats fill quickly for February's pleasant winter-to-spring pilgrimage window. Call 9901333113 or 9632721942 early.",
          },
          {
            title: "Review the ₹21,999 Per Person Inclusions",
            detail:
              "The ₹21,999 per person package covers AC Volvo Bus transport (pushback seats), comfortable AC rooms, and Breakfast, Lunch & Dinner throughout the 6 Nights / 7 Days trip.",
          },
          {
            title: "Share Boarding & Senior Assistance Details",
            detail:
              "Let our Bengaluru team (Kodigehalli Main Road, Vidyaranyapura) know your preferred Bangalore pickup point and any senior citizen seating requests.",
          },
        ],
      },
    },
    experienceSection: {
      heading: "Designed for Devotees, Families & Senior Citizens",
      paragraphs: [
        "Every Spiritual Maha Yatra itinerary is paced around temple darshan timings—morning abhishekam windows, afternoon rest in AC rooms, and unhurried evening aarti visits at Rameswaram and Kanyakumari.",
        "If you are looking for a shorter 1-day Karnataka–Tamil Nadu pilgrimage, check our Triranga Darshana One Day Trip, or for an all-India Shiva pilgrimage, explore our 25-Day 12 Jyotirlinga Spiritual Yatra.",
      ],
    },
    faqs: [
      {
        question: "What is the starting date and duration of the Spiritual Maha Yatra?",
        answer:
          "The Spiritual Maha Yatra starts on 12 February 2027 and runs for 6 Nights / 7 Days from Bangalore.",
      },
      {
        question: "What is the price per person for Spiritual Maha Yatra?",
        answer:
          "The package price is ₹21,999 per person, which includes AC Volvo Bus transport (pushback seats), comfortable AC rooms, and daily Breakfast, Lunch & Dinner.",
      },
      {
        question: "Which temples are covered in the Spiritual Maha Yatra package?",
        answer:
          "It covers five major South India temple circuits: Panchabhoota Linga Temples, 9 Navagraha Temples, Nava Tirupati Temples, Rameswaram & Dhanushkodi, and Kanyakumari Amman Temple.",
      },
      {
        question: "Are meals and AC hotel rooms included in ₹21,999?",
        answer:
          "Yes, comfortable AC room stays and daily Breakfast, Lunch, and Dinner are included in the ₹21,999 per person tariff.",
      },
      {
        question: "How do I book seats for the 12 February 2027 Spiritual Maha Yatra?",
        answer:
          "You can call 9901333113 or 9632721942, or message Khushi Tours & Travels on WhatsApp to reserve your AC Volvo Bus seats.",
      },
    ],
    relatedPackage: {
      title: "Spiritual Maha Yatra (6 Nights / 7 Days • 12 Feb 2027)",
      href: "/packages/pilgrimage/spiritual-maha-yatra/",
      price: "₹21,999 / Person",
      ctaLabel: "View Spiritual Maha Yatra Package",
    },
    internalLinks: [
      {
        label: "Spiritual Maha Yatra Package",
        href: "/packages/pilgrimage/spiritual-maha-yatra/",
      },
      {
        label: "12 Jyotirlinga Yatra Package",
        href: "/packages/pilgrimage/12-jyotirlinga-yatra/",
      },
      {
        label: "12 Jyotirlinga Yatra Guide",
        href: "/blog/12-jyotirlinga-yatra-from-bangalore-guide/",
      },
      {
        label: "Triranga Darshana One Day Guide",
        href: "/blog/triranga-darshana-one-day-trip-from-bangalore/",
      },
      {
        label: "All Pilgrimage Packages",
        href: "/packages/pilgrimage/",
      },
      {
        label: "Hire Tempo Traveller Bangalore",
        href: "/hire-tempo-traveller-bangalore/",
      },
    ],
  },
  {
    slug: "12-jyotirlinga-yatra-from-bangalore-guide",
    title: "12 Jyotirlinga Yatra from Bangalore: 25-Day Route, Shrines List & Complete Planning Guide",
    metaTitle: "12 Jyotirlinga Yatra from Bangalore | 25-Day Complete Guide",
    metaDescription:
      "Plan your 25-day 12 Jyotirlinga Yatra from Bangalore covering all 12 Shiva shrines across 8 states plus Ayodhya, Kashi & Puri with AC coach, stays & Satvik meals.",
    category: "Pilgrimage Guides",
    author: "Khushi Tours & Travels Team",
    publishedDate: "2026-12-28",
    lastUpdated: "December 2026",
    readTime: "7 min read",
    image: "/images/destinations/12-jyotirlinga-shiva.jpg",
    imageAlt:
      "12 Jyotirlinga Spiritual Yatra from Bangalore — 25 Days / 24 Nights pan-India pilgrimage by Khushi Tours & Travels",
    directAnswer:
      "The 12 Jyotirlinga Yatra from Bangalore is a 25 Days / 24 Nights pan-India pilgrimage covering all twelve sacred Jyotirlinga shrines of Lord Shiva across 8 states—along with Mathura, Ayodhya, Gaya, and Puri—with AC Volvo Coach or Luxury Tempo Traveller transit, 3-star hotel stays, Satvik vegetarian meals, and senior-friendly pacing.",
    quickOverview: [
      {
        label: "All 12 Jyotirlingas in 1 Yatra",
        value:
          "Somnath, Mallikarjuna, Mahakaleshwar, Omkareshwar, Kedarnath, Bhimashankar, Kashi Vishwanath, Trimbakeshwar, Baidyanath, Nageshwar, Rameshwaram, and Grishneshwar.",
      },
      {
        label: "Duration & Additional Dhamas",
        value:
          "25 Days / 24 Nights departing from Bangalore, also covering Ayodhya Ram Mandir, Mathura–Vrindavan, Bodh Gaya, and Puri Jagannath.",
      },
      {
        label: "Senior-Friendly Group Logistics",
        value:
          "AC Volvo Coach / Luxury Tempo Traveller with dual long-distance chauffeurs, 3-star AC rooms, 3-time Satvik pure veg meals, and 24/7 tour coordinator support.",
      },
    ],
    tableSection: {
      heading: "All 12 Jyotirlinga Shrines Covered from Bangalore",
      intro:
        "Our 25-day pan-India circuit is structured in five geographical phases so devotees travel smoothly without backtracking:",
      headers: ["Phase & Days", "Jyotirlinga Shrines Covered", "State(s)", "Key Highlights"],
      rows: [
        {
          cells: [
            "Phase 1 (Days 1–5)",
            "Mallikarjuna, Bhimashankar, Trimbakeshwar, Grishneshwar",
            "Andhra Pradesh & Maharashtra",
            "Srisailam hills, Sahyadri forest, Godavari origin & Ellora corridor",
          ],
        },
        {
          cells: [
            "Phase 2 (Days 6–10)",
            "Omkareshwar, Mahakaleshwar, Somnath, Nageshwar",
            "Madhya Pradesh & Gujarat",
            "Narmada Mandhata island, Ujjain Bhasma Aarti guidance & Dwarka",
          ],
        },
        {
          cells: [
            "Phase 3 (Days 11–16)",
            "Kedarnath (+ Mathura, Vrindavan, Haridwar)",
            "UP & Uttarakhand",
            "Ganga Aarti at Har Ki Pauri & Himalayan Kedarnath darshan",
          ],
        },
        {
          cells: [
            "Phase 4 (Days 17–21)",
            "Kashi Vishwanath, Baidyanath (+ Ayodhya, Gaya)",
            "UP, Bihar & Jharkhand",
            "Ram Janmabhoomi, Kashi Ganga ghats, Bodh Gaya & Deoghar",
          ],
        },
        {
          cells: [
            "Phase 5 (Days 22–25)",
            "Ramanathaswamy (+ Puri Jagannath)",
            "Odisha & Tamil Nadu",
            "Puri sea coast, Pamban Bridge & 22 sacred theerthams at Rameshwaram",
          ],
        },
      ],
    },
    practicalSection: {
      heading: "How to Plan a Stress-Free 12 Jyotirlinga Yatra from Bangalore",
      subtopicA: {
        heading: "Why Choose an Organized Group Coach Yatra Over DIY Multi-Flight Planning?",
        paragraphs: [
          "Visiting all 12 Jyotirlingas independently requires coordinating 8 state borders, remote hill transfers (Kedarnath and Srisailam), local temple darshan queues, and pure vegetarian meals across diverse regions.",
          "With Khushi Tours & Travels, dual experienced chauffeurs, interstate permits, highway tolls, 3-star hotel check-ins, and 3-time Satvik meals are handled end-to-end—plus EMI payment plans and seasonal early-booking discounts are available on our flagship 12 Jyotirlinga hub.",
        ],
      },
      subtopicB: {
        heading: "Essential Checklist Before Booking Your 12 Jyotirlinga Seats",
        steps: [
          {
            title: "Plan Kedarnath Registration & Medical Fitness",
            detail:
              "Kedarnath sits at 3,583 metres in the Himalayas; advance yatra registration and helicopter/pony options are coordinated based on weather.",
          },
          {
            title: "Review EMI & Seasonal Payment Options",
            detail:
              "Explore flexible monthly installment options and seasonal discounts directly on our 12 Jyotirlinga package page.",
          },
          {
            title: "Compare Shorter South India Pilgrimage Options",
            detail:
              "If you prefer a 7-day South India temple circuit first, check our Spiritual Maha Yatra (6N/7D) or our 1-day Triranga Darshana trip.",
          },
        ],
      },
    },
    experienceSection: {
      heading: "Trusted by Senior Citizens & Families Across Bengaluru",
      paragraphs: [
        "Operating from Kodigehalli Main Road (Vidyaranyapura) in North Bengaluru, Khushi Tours & Travels designs long-distance yatras around 350–450 km daily transit blocks with regular comfort halts, first-aid readiness, and a dedicated logistics manager.",
        "Whether you join our fixed-departure 25-day 12 Jyotirlinga Spiritual Yatra or book a private Force Urbania / Luxury Tempo Traveller for your extended family, every detail is transparent from day one.",
      ],
    },
    faqs: [
      {
        question: "How many days does the 12 Jyotirlinga Yatra from Bangalore take?",
        answer:
          "Our complete pan-India 12 Jyotirlinga Spiritual Yatra takes 25 Days / 24 Nights, covering all 12 Jyotirlingas across 8 states along with Ayodhya, Mathura, Gaya, and Puri.",
      },
      {
        question: "What is included in Khushi Travels' 12 Jyotirlinga package?",
        answer:
          "The package includes AC Volvo Coach or Luxury Tempo Traveller with dual chauffeurs, 3-star hotel stays (twin/triple sharing), daily Satvik pure vegetarian breakfast, lunch & dinner, VIP darshan guidance, and all interstate permits, tolls, and parking.",
      },
      {
        question: "Is the 12 Jyotirlinga Yatra suitable for senior citizens?",
        answer:
          "Yes, the itinerary is specifically paced for senior citizens with comfortable AC coaches, 350–450 km daily drive limits, rest intervals, and ground coordinator assistance.",
      },
      {
        question: "Are EMI or installment plans available for the 12 Jyotirlinga tour?",
        answer:
          "Yes, flexible installment plans and seasonal booking offers are available. Contact 9901333113 on call or WhatsApp for current departure dates and payment schedules.",
      },
    ],
    relatedPackage: {
      title: "12 Jyotirlinga Spiritual Yatra (25 Days / 24 Nights)",
      href: "/packages/pilgrimage/12-jyotirlinga-yatra/",
      price: "₹1,49,999 / Person",
      ctaLabel: "View 12 Jyotirlinga Package",
    },
    internalLinks: [
      {
        label: "12 Jyotirlinga Yatra Package",
        href: "/packages/pilgrimage/12-jyotirlinga-yatra/",
      },
      {
        label: "Spiritual Maha Yatra (6N/7D)",
        href: "/packages/pilgrimage/spiritual-maha-yatra/",
      },
      {
        label: "Spiritual Maha Yatra Guide",
        href: "/blog/spiritual-maha-yatra-south-india-temple-tour-from-bangalore/",
      },
      {
        label: "Kashi, Triveni & Ayodhya Yatra",
        href: "/packages/pilgrimage/kashi-triveni-ayodhya/",
      },
      {
        label: "Triranga Darshana Guide",
        href: "/blog/triranga-darshana-one-day-trip-from-bangalore/",
      },
      {
        label: "All Pilgrimage Packages",
        href: "/packages/pilgrimage/",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
