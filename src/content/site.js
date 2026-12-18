/**
 * Public copy for the Mythfits site.
 * Edit this file to change headings, paragraphs, navigation, metadata and form labels.
 * Images are copied from mythfits-assets into public/ when you run the site.
 *
 * A heading is a list of segments. `accent` colors a segment and `breakAfter`
 * starts a new line after it.
 */

const defaultCallout = {
  title: "What could we accomplish together?",
  text: "Tell us what you are trying to achieve. We’ll explore where we can make a meaningful difference.",
  action: { label: "Let’s Talk", href: "/contact" },
};

export const site = {
  name: "Mythfits",
  url: "https://mythfits.io",
  description:
    "Mythfits is an independent product and operations studio. We help businesses and communities accomplish more, with less, in less time.",
  seo: {
    knowsAbout: [
      "Product development",
      "Operational improvement",
      "Process automation",
      "Technology modernization",
    ],
    serviceTypes: [
      "Product development",
      "Operational improvement",
      "Technology modernization",
      "Ongoing partnership",
    ],
  },
  shareImage: "/hero/og-image.jpg",
  logo: "/brand/logo-light-background.png",
  mark: { src: "/brand/phoenix-mark.webp", width: 280, height: 185 },
  wordmark: ["Myth", "fits"],
  nav: [
    { href: "/capabilities", label: "Capabilities" },
    { href: "/work", label: "Our Work" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Let’s Talk", cta: true },
  ],
  footer: {
    text: "Ideas into reality.",
    links: [
      { href: "/capabilities", label: "Capabilities" },
      { href: "/work", label: "Our work" },
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
    ],
  },
  pages: {
    home: {
      meta: {
        title: "A better future. Built differently. | Mythfits",
        description:
          "Mythfits is an independent product and operations studio. We help businesses and communities accomplish more, with less, in less time.",
      },
      hero: {
        eyebrow: "Independent product & operations studio",
        title: [
          { text: "A better future.", breakAfter: true },
          { text: "Built differently.", accent: true },
        ],
        paragraphs: [
          "We believe progress shouldn't be limited by the resources available to pursue it.",
          "We help businesses and communities accomplish more, with less, in less time. Combining strategy, technology and operational excellence to turn possibility into progress.",
        ],
        actions: [
          { label: "Work With Us", href: "/contact" },
          { label: "Explore Our Work", href: "/work", secondary: true },
        ],
        image: {
          src: "/hero/phoenix-awakening.webp",
          width: 1100,
          height: 825,
          alt: "A copper phoenix rises from glowing embers, one wing unfinished and one complete",
        },
        mission: "Technology should improve the human experience, not replace it.",
      },
      callout: defaultCallout,
    },
    capabilities: {
      meta: {
        title: "Capabilities | Mythfits",
        description:
          "Whether you are launching something new or improving how your organization works, Mythfits focuses on outcomes rather than hours, tools or unnecessary layers.",
      },
      hero: {
        eyebrow: "Capabilities",
        title: [
          { text: "More capability.", breakAfter: true },
          { text: "Less complexity.", accent: true },
        ],
        lede: "Whether you are launching something new or improving how your organization works, we focus on outcomes rather than hours, tools or unnecessary layers.",
      },
      callout: { ...defaultCallout, title: "Let’s solve something together." },
    },
    work: {
      meta: {
        title: "Our Work | Mythfits",
        description:
          "The products Mythfits is developing reflect our curiosity, our capabilities and our belief that thoughtfully designed technology can make everyday life better.",
      },
      hero: {
        eyebrow: "Our work",
        title: [{ text: "Ideas into " }, { text: "reality.", accent: true }],
        lede: "The products we are developing reflect our curiosity, our capabilities and our belief that thoughtfully designed technology can make everyday life better.",
      },
      callout: {
        ...defaultCallout,
        title: "Let’s build what comes next.",
        text: "Have an operational challenge or a new product in mind? We’d love to hear what you’re trying to accomplish.",
      },
    },
    about: {
      meta: {
        title: "About Us | Mythfits",
        description:
          "Mythfits is a company that prioritizes capability over size, creating real value today and expanding what we can contribute tomorrow.",
      },
      hero: {
        eyebrow: "About Mythfits",
        title: [
          { text: "Small by design.", breakAfter: true },
          { text: "Ambitious by nature.", accent: true },
        ],
        lede: "We’re building a company that prioritizes capability over size, creating real value today and expanding what we can contribute tomorrow.",
      },
      callout: defaultCallout,
    },
    contact: {
      meta: {
        title: "Contact | Mythfits",
        description:
          "Tell Mythfits what’s standing between where you are and where you want to be. Let’s explore a better way forward.",
      },
      hero: {
        eyebrow: "Contact",
        title: [
          { text: "What are you trying", breakAfter: true },
          { text: "to " },
          { text: "accomplish?", accent: true },
        ],
        lede: "Tell us what’s standing between where you are and where you want to be. Let’s explore a better way forward.",
      },
    },
    notFound: {
      meta: {
        title: "Page not found | Mythfits",
        description: "This page doesn’t exist on the Mythfits site.",
      },
      hero: {
        eyebrow: "Page not found",
        title: [{ text: "We couldn’t find " }, { text: "that page.", accent: true }],
        lede: "The address may have changed, or the page may never have existed.",
        actions: [
          { label: "Go to the homepage", href: "/" },
          { label: "Contact us", href: "/contact", secondary: true },
        ],
      },
    },
  },
  // The V1 idea form stays in service on /contact until the commercial inquiry form replaces it.
  form: {
    id: "talk",
    eyebrow: "Let's talk",
    title: "Tell us what's been on your mind.",
    intro: [
      "You don't need a polished pitch. Share the idea, the problem behind it, and why it matters to you.",
      "Tell us where you're stuck and what you'd like to contribute. We'll see whether there's a way to move it forward together.",
    ],
    requiredNote: "All fields are required unless marked optional.",
    privacyNote: "We use what you share to review your idea and reply if there’s a fit. Leave out confidential details and other people’s personal information.",
    submit: "Send your idea",
    sending: "Sending your idea…",
    successTitle: "Your idea was received.",
    successBody:
      "Thank you. We'll review it for fit and capacity. If there's a promising way to move it forward together, we'll reply at the email you gave us.",
    another: "Send another idea",
    fields: {
      name: "Your name",
      email: "Your email",
      idea: "What's your idea, or the problem you want to solve?",
      helps: "Who could it help, and how?",
      tried: "What have you tried or learned so far?",
      contribute: "What would you bring to the work, and where do you need help?",
    },
  },
};

export function headingText(segments) {
  return segments.map((segment) => segment.text.trim()).join(" ");
}
