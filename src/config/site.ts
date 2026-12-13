/**
 * ============================================================================
 *  THE ONLY FILE YOU NEED TO EDIT TO CHANGE THE WHOLE WEBSITE.
 *  Business details, every piece of text, services, FAQs, photos and video are
 *  set here. Colours live in src/app/globals.css (the @theme block).
 *
 *  Photos and video: drop the files into /public and set their paths below.
 *  Leave a path as `undefined` and a labelled placeholder is shown instead.
 * ============================================================================
 */
import type { IconName } from "@/components/Icon";

/** Show the pricing section? No prices were provided, so it stays off. */
const SHOW_PRICING = false;

export const site = {
  /* ------------------------------ Business ------------------------------ */
  name: "Clean Touch Domestic Cleaning",
  shortName: "Clean Touch",
  logoSubtitle: "Domestic Cleaning · Cardiff",
  /** No phone number was provided. Leave both as `undefined` and every call button is replaced by a message button. */
  phone: undefined as string | undefined,
  phoneHref: undefined as string | undefined,
  email: undefined as string | undefined,
  /** Where "Message on Instagram" buttons go. */
  messageUrl: "https://www.instagram.com/cleantouchdomesticcleaning/",
  messageLabel: "Message on Instagram",
  /**
   * The bio also says "WhatsApp", but no WhatsApp number was supplied.
   * When you have it, set the link like "https://wa.me/447XXXXXXXXX" and a WhatsApp button appears in the booking section and footer.
   */
  whatsappUrl: undefined as string | undefined,
  whatsappLabel: "Message on WhatsApp",
  /** Extra social links for the booking section and footer (the Instagram button above is separate). */
  social: [] as { label: string; url: string }[],
  /** Opening hours were not provided. Add a line (for example "Monday to Friday, 8 AM to 5 PM") to show it. */
  hours: undefined as string | undefined,
  /** Used by Google (structured data). Only used when `hours` is set. */
  openingHours: undefined as
    | { days: string[]; opens: string; closes: string }
    | undefined,
  address: {
    city: "Cardiff",
    region: "Wales",
    postalCode: "",
    country: "GB",
  },
  serviceArea:
    "Cardiff and CF postcodes: Penarth, Llandaff, Roath, Canton, Pontcanna, Whitchurch and surrounding areas",
  areaServed: [
    "Cardiff",
    "Penarth",
    "Llandaff",
    "Roath",
    "Canton",
    "Pontcanna",
    "Whitchurch",
  ],
  /** Final website address. Set NEXT_PUBLIC_SITE_URL when the site is live. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  announcement: "Cardiff-based solo cleaner. Free, no-obligation quotes.",
  /** Page title and description for Google and link previews. */
  seo: {
    title: "Home & Business Cleaning in Cardiff",
    description:
      "Solo, owner-operated domestic and commercial cleaning by Clean Touch Domestic Cleaning in Cardiff. Regular cleaning, deep cleans, end of tenancy, one-off sparkle cleans and office cleaning across Penarth, Llandaff, Roath, Canton, Pontcanna, Whitchurch and nearby CF areas. Free, no-obligation quotes.",
  },

  /* ----------------------- Menu (pricing link is automatic) ----------------------- */
  nav: [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    ...(SHOW_PRICING ? [{ label: "Pricing", href: "#pricing" }] : []),
    { label: "FAQ", href: "#faq" },
  ],
  /** Text on the main buttons. */
  cta: {
    quote: "Get a Free Quote",
    menuQuote: "Free quote",
    callPrefix: "Call or Text",
  },

  /* -------------------------- Turn sections on or off -------------------------- */
  sections: {
    stats: true,
    why: true,
    services: true,
    about: true,
    /** No add-on prices were provided. */
    addons: false,
    pricing: SHOW_PRICING,
    included: true,
    /** No before and after photos yet. Turn on when you have a pair (see `beforeAfter`). */
    beforeAfter: false,
    /** No client reviews were provided. Turn on once you have real ones (see `reviews`). */
    reviews: false,
    howItWorks: true,
    faq: true,
  },

  /* -------------------------------- Hero -------------------------------- */
  hero: {
    badge: "180+ cleaning transformations shared on Instagram",
    headline: "Trusted Solo Home & Business Cleaning in Cardiff",
    subheadline:
      "Reliable, detail-focused domestic and commercial cleaning by Clean Touch Domestic Cleaning. Personal, consistent care to help Cardiff homes and businesses sparkle.",
    points: [
      "Cardiff-based solo cleaner",
      "Homes & local businesses",
      "Free, no-obligation quotes",
    ],
    /**
     * HERO MEDIA. Choose what the top of the page shows:
     *  - video: set `mp4` (and ideally `webm`) plus a `poster` image. Plays muted and loops.
     *  - image: set `image` only.
     *  - nothing (all undefined): a labelled placeholder is shown.
     */
    video: {
      mp4: "video/hero.mp4" as string | undefined,
      webm: undefined as string | undefined,
    },
    poster: undefined as string | undefined,
    image: "/images/hero-poster.jpg" as string | undefined,
    /** How dark the layer over the hero is (0 to 100). Raise it if text is hard to read. */
    overlay: 40,
  },

  /* ---------------------- Numbers strip (under the hero) ---------------------- */
  /** Use `value` for a number that counts up, or `text` for words. Only put real facts here. */
  stats: [
    { text: "180+", label: "real cleaning transformations shared" },
    { text: "Solo", label: "same trusted person every visit" },
    { text: "Cardiff", label: "homes and local businesses" },
    { text: "Free", label: "no-obligation quotes" },
  ] as {
    value?: number;
    decimals?: number;
    suffix?: string;
    text?: string;
    label: string;
  }[],

  /* ------------------------------ Why choose us ------------------------------ */
  why: {
    eyebrow: "Why choose us",
    heading: "Why Cardiff chooses Clean Touch",
    items: [
      {
        icon: "user",
        title: "Same Trusted Person Every Visit",
        text: "A Cardiff-based solo cleaner, so you get personal, consistent care every time.",
      },
      {
        icon: "clipboard",
        title: "Homes & Local Businesses",
        text: "Domestic homes plus local offices, salons and small businesses.",
      },
      {
        icon: "heart",
        title: "180+ Real Transformations",
        text: "Real cleaning results shared on Instagram, so you can see the work before you book.",
      },
      {
        icon: "clock",
        title: "Flexible Availability",
        text: "Regular and one-off cleans to suit you. Message for quotes and availability.",
      },
    ] as { icon: IconName; title: string; text: string }[],
  },

  /* -------------------------------- Services -------------------------------- */
  /** `image` is the photo path inside /public (leave it out for a placeholder). `price` is optional (leave out to hide the price tag). */
  services: {
    eyebrow: "What we clean",
    heading: "Cleaning services",
    intro:
      "Regular, deep, end of tenancy, one-off and commercial cleaning across Cardiff. Tell us what you need and get a free quote.",
    cardLink: "Get a quote",
    items: [
      {
        id: "regular",
        title: "Regular Domestic Cleaning",
        text: "Weekly or fortnightly upkeep to keep Cardiff homes fresh and spotless.",
        image: "/images/regular.jpg",
      },
      {
        id: "deep",
        title: "Deep Cleaning",
        text: "Detailed top-to-bottom clean for kitchens, bathrooms, limescale, and neglected areas.",
        image: "/images/deep.jpg",
      },
      {
        id: "tenancy",
        title: "End of Tenancy & Move-In Cleaning",
        text: "Complete property reset for tenants, landlords, and homeowners.",
        image: "/images/tenancy.jpg",
      },
      {
        id: "sparkle",
        title: "One-Off Sparkle Cleans",
        text: "Ideal before guests, events, or seasonal resets.",
        image: "/images/sparkle.jpg",
      },
      {
        id: "commercial",
        title: "Commercial & Office Cleaning",
        text: "Reliable cleaning for local Cardiff offices, salons, and small businesses.",
        image: "/images/commercial.jpg",
      },
    ] as {
      id: string;
      title: string;
      text: string;
      image?: string;
      price?: string;
    }[],
  },

  /* ---------------------------------- About ---------------------------------- */
  about: {
    eyebrow: "About us",
    heading: "Personal, consistent cleaning, every visit.",
    paragraphs: [
      "Clean Touch Domestic Cleaning is a Cardiff-based solo cleaner, so you get the same trusted person every visit, with personal, consistent care for your home or workplace.",
      "From regular upkeep and deep cleans to end of tenancy, one-off sparkle cleans and local offices, salons and small businesses, there are over 180 real cleaning transformations shared on Instagram.",
    ],
    points: [
      "Same trusted person every visit",
      "Domestic homes & local commercial spaces",
      "Flexible regular & one-off availability",
      "Free, no-obligation quotes",
    ],
    button: "Get a Free Quote",
    ratingChip: "180+ transformations",
    badge: { title: "Cardiff-based", text: "owner-operated" },
    image: "/images/about.png" as string | undefined,
    photoAlt: "The owner of Clean Touch Domestic Cleaning",
    photoLabel: "Photo: portrait of the owner",
  },

  /* ----------------------------- Add-ons (hidden: no prices) ----------------------------- */
  addons: {
    eyebrow: "Add-ons",
    heading: "Add extras to any clean",
    intro: "Add any of these to your visit.",
    footnote: "Your free quote confirms the final price for your property.",
    items: [] as { name: string; price: string }[],
  },

  /* ----------------------- What a clean covers (checklist) ----------------------- */
  included: {
    eyebrow: "What we cover",
    heading: "What a typical clean includes",
    note: "Your free quote confirms exactly what is included for your property.",
    groups: [
      {
        title: "Kitchen",
        items: [
          "Hob & oven front",
          "Sink and taps",
          "Worktops and cabinet fronts",
          "Hoovering & mopping",
        ],
      },
      {
        title: "Bathrooms",
        items: [
          "Toilet, shower and bath",
          "Tiles and mirrors",
          "Sinks and taps",
          "Floors mopped",
        ],
      },
      {
        title: "Living areas",
        items: [
          "Dusting all surfaces",
          "Skirting boards and door frames",
          "Hoovering & mopping",
          "Cushions tidied",
        ],
      },
      {
        title: "Bedrooms",
        items: [
          "Beds made",
          "Surfaces dusted",
          "Mirrors wiped",
          "Floors hoovered",
        ],
      },
    ] as { title: string; items: string[] }[],
  },

  /* ------------------ Pricing (hidden: no prices were provided) ------------------ */
  /** To show it: set SHOW_PRICING to true at the top and replace these SAMPLE prices with real ones. */
  pricing: {
    eyebrow: "Pricing",
    heading: "Simple, fixed pricing",
    intro:
      "Pick how often you would like a clean. The more regular, the better the price.",
    footnote: "Final quote is confirmed after a free walk-through.",
    popularLabel: "Most popular",
    button: "Get this quote",
    frequencies: [
      {
        key: "oneTime",
        label: "One-time",
        mult: 1,
        note: "Single visit, no commitment",
      },
      {
        key: "fortnightly",
        label: "Every 2 weeks",
        mult: 0.9,
        note: "You save 10%",
      },
      { key: "weekly", label: "Every week", mult: 0.85, note: "You save 15%" },
    ] as { key: string; label: string; mult: number; note: string }[],
    defaultFrequency: "fortnightly",
    plans: [
      {
        name: "Flat",
        text: "Studio to 1 bedroom",
        base: 0,
        popular: false,
        items: ["1 bathroom", "Kitchen and living area"],
      },
      {
        name: "Family home",
        text: "2 to 3 bedrooms",
        base: 0,
        popular: true,
        items: ["Up to 2 bathrooms", "Kitchen, living and bedrooms"],
      },
      {
        name: "Large home",
        text: "4 or more bedrooms",
        base: 0,
        popular: false,
        items: ["3 or more bathrooms", "All rooms and hallways"],
      },
    ] as {
      name: string;
      text: string;
      base: number;
      popular: boolean;
      items: string[];
    }[],
  },

  /* --------------------------------- Before/after --------------------------------- */
  beforeAfter: {
    eyebrow: "Results",
    heading: "See the difference",
    text: "Drag the handle to wipe the mess away.",
    // Same room, same angle, same light. 16:10, e.g. 1600x1000. Leave out for placeholders.
    before: undefined as string | undefined,
    after: undefined as string | undefined,
  },

  /* ---------------------------------- Reviews (hidden: none provided) ---------------------------------- */
  /** `place` is optional. Add real reviews, then set `sections.reviews` to true. */
  reviews: {
    eyebrow: "Reviews",
    heading: "What our customers say",
    items: [] as { text: string; name: string; place?: string; initial?: string }[],
  },

  /* --------------------------- How it works + FAQ --------------------------- */
  howItWorks: {
    eyebrow: "Simple as 1, 2, 3",
    heading: "How booking works",
    steps: [
      {
        title: "Send the quote form or message us",
        text: "Use the quick form on this page, or message Clean Touch on Instagram.",
      },
      {
        title: "Get your free quote",
        text: "Tell us about your property and what you need. Quotes are free, with no obligation.",
      },
      {
        title: "Relax while we clean",
        text: "Your cleaner arrives and looks after your property with care.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Common questions",
    items: [
      {
        q: "Which areas do you cover?",
        a: "Cardiff and CF postcodes, including Penarth, Llandaff, Roath, Canton, Pontcanna, Whitchurch and surrounding areas.",
      },
      {
        q: "Will I get the same cleaner every visit?",
        a: "Yes. Clean Touch is a solo, owner-operated service, so it is the same trusted person every visit.",
      },
      {
        q: "Do you clean businesses as well as homes?",
        a: "Yes. As well as domestic homes, Clean Touch cleans local Cardiff offices, salons and small businesses.",
      },
      {
        q: "Do you offer end of tenancy cleaning?",
        a: "Yes. End of tenancy and move-in cleaning is a complete property reset for tenants, landlords, and homeowners.",
      },
      {
        q: "Is the quote really free?",
        a: "Yes. Quotes are free, with no obligation.",
      },
      {
        q: "How do I get a quote or check availability?",
        a: "Fill out the quick quote form on this page or send a message on Instagram.",
      },
    ] as { q: string; a: string }[],
  },

  /* ------------------------------ Booking section + form ------------------------------ */
  book: {
    eyebrow: "Get your quote",
    heading: "Ready for a sparkling clean?",
    text: "Send a few details, or message us on Instagram, and get your free, no-obligation quote.",
  },
  form: {
    heroTitle: "Get a free quote",
    heroSub: "Free, no-obligation quote.",
    serviceLabel: "Service",
    /** The dropdown lists the services above, plus anything here. */
    extraServiceOptions: ["Not sure yet"],
    propertyLabel: "Type of property",
    propertyOptions: [
      "House",
      "Flat",
      "Rental property (end of tenancy)",
      "Office, salon or business premises",
      "Other",
    ],
    notesLabel: "Anything we should know? (optional)",
    notesPlaceholder: "Access, pets, areas that matter most",
    submit: "Request a Free Quote",
    successTitle: "Thank you!",
    successText: "We have your request and will be in touch soon.",
    sendAnother: "Send another request",
    networkError: "Network problem. Please try again or message us on Instagram.",
  },

  /* ---------------------------------- Footer ---------------------------------- */
  footer: {
    blurb:
      "Solo, owner-operated domestic and commercial cleaning in Cardiff, Wales.",
    credit: "",
  },
};

export type Site = typeof site;
