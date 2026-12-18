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
  // Shared across pages: the homepage summarizes what the inner pages describe in full.
  capabilities: [
    {
      id: "product-development",
      eyebrow: "Product development",
      title: "Build something new.",
      text: "Turn an opportunity into a useful, sustainable product.",
      examples: [
        "Product discovery and prioritization",
        "Prototype and validate with users",
        "Design, build and launch a maintainable product",
      ],
    },
    {
      id: "operational-improvement",
      eyebrow: "Operational improvement",
      title: "Make more possible.",
      text: "Find the friction in your work and eliminate it, through better processes, tools and thoughtful automation.",
      examples: [
        "Map workflows and recurring bottlenecks",
        "Simplify or eliminate unnecessary steps",
        "Automate repetitive work where it creates value",
      ],
    },
    {
      id: "technology-modernization",
      eyebrow: "Technology modernization",
      title: "Move beyond limitations.",
      text: "Replace disconnected or outdated systems with foundations that support growth.",
      examples: [
        "Evaluate existing systems and total cost",
        "Integrate tools and reduce duplication",
        "Modernize incrementally with clear priorities",
      ],
    },
    {
      id: "ongoing-partnership",
      eyebrow: "Ongoing partnership",
      title: "Grow with confidence.",
      text: "Gain a partner who understands the bigger picture and can help you make and execute technology decisions.",
      examples: [
        "Plan improvements around business outcomes",
        "Maintain and evolve agreed systems",
        "Build long-term capability without unnecessary overhead",
      ],
    },
  ],
  process: [
    { title: "Understand", text: "Find the real problem, not just the requested solution." },
    { title: "Simplify", text: "Challenge assumptions and remove unnecessary work." },
    { title: "Create", text: "Build the right solution with focus and care." },
    { title: "Operate", text: "Keep it reliable, maintainable and economical." },
    { title: "Evolve", text: "Measure what matters and improve with experience." },
  ],
  // Product images are real screenshots supplied by Zach (Forge task MTH-005). Sources are in mythfits-assets/work.
  products: [
    {
      id: "pta",
      tag: "Community technology",
      name: "YourPTA",
      tagline: "Less administration. More community.",
      screenshot: {
        src: "/work/yourpta-1520.webp",
        srcset: "/work/yourpta-760.webp 760w, /work/yourpta-1520.webp 1520w",
        width: 1520,
        height: 727,
        alt: "Screenshot of a school PTA home page built on YourPTA, with a welcome message, Join and Volunteer buttons, and links to the calendar, newsletters and volunteering",
      },
      summary: "The everyday work of parent-teacher associations should be simpler. YourPTA is designed to reduce administrative burden, preserve knowledge across volunteer leadership transitions and make technology accessible.",
      demonstrates: "A recurring organizational problem, approached as a reusable product rather than a one-off website.",
    },
    {
      id: "forge",
      tag: "Internal operations platform",
      name: "The Forge",
      tagline: "A better way to work.",
      screenshot: {
        src: "/work/the-forge-1520.webp",
        srcset: "/work/the-forge-760.webp 760w, /work/the-forge-1520.webp 1520w",
        width: 1520,
        height: 731,
        alt: "Screenshot of The Forge dashboard, showing projects, a task board, recent handoffs, quality gates, the playbook and the roadmap",
      },
      summary: "Our internal operating environment brings product development, organizational knowledge and collaboration together, helping a small team coordinate work without unnecessary handoffs.",
      demonstrates: "A practical example of designing the way we work, not just the products we deliver.",
    },
    {
      id: "hearth",
      tag: "Intentional living",
      name: "The Hearth",
      tagline: "Discover what you’re capable of becoming.",
      screenshot: {
        src: "/work/the-hearth-1520.webp",
        srcset: "/work/the-hearth-760.webp 760w, /work/the-hearth-1520.webp 1520w",
        width: 1520,
        height: 725,
        alt: "Screenshot of The Hearth explore screen, a wheel of eight disciplines around a central ember with The Kitchen selected",
      },
      summary: "A digital space for exploring interests, developing skills and pursuing meaningful experiences, inspired by a belief that personal growth should extend beyond the screen.",
      demonstrates: "An exploration of how imaginative technology can encourage people to engage more fully with life.",
    },
  ],
  // Founder descriptions are drafts until Zach and Kerry approve them.
  founders: [
    {
      name: "Zach Diehl",
      strengths: "Engineering, product development and technology operations.",
      about: "Engineering leadership, product development and resourceful technology operations.",
    },
    {
      name: "Kerry Diehl",
      strengths: "Operations, product strategy and the customer experience.",
      about: "Product judgment, customer perspective, operations and community leadership.",
    },
  ],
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
      different: {
        eyebrow: "Why we’re different",
        title: [
          { text: "Doing more.", breakAfter: true },
          { text: "With less. " },
          { text: "Faster.", accent: true },
        ],
        text: "We’re operators, not just engineers. We look at the whole problem, challenge unnecessary complexity and focus our effort where it creates the most value. Better outcomes don’t have to come with bigger teams or bigger budgets.",
        pillars: [
          {
            label: "Capability",
            title: "Think across disciplines.",
            text: "Strategy, design, engineering and operations work together, not in isolated handoffs.",
          },
          {
            label: "Resourcefulness",
            title: "Make every resource count.",
            text: "Reuse what works, simplify what doesn't and reinvest the time and resources we save.",
          },
          {
            label: "Execution",
            title: "Shorten the path to value.",
            text: "Make decisions close to the work, test early and build sustainable solutions that keep delivering.",
          },
        ],
      },
      capabilities: {
        eyebrow: "What we do",
        title: [{ text: "Your challenges.", breakAfter: true }, { text: "Our capabilities." }],
        lede: "From growing businesses to volunteer-led organizations, we work with people who want to make the most of what they have.",
        action: { label: "Explore Capabilities", href: "/capabilities" },
      },
      work: {
        eyebrow: "What we’re building",
        title: [{ text: "We don’t just advise.", breakAfter: true }, { text: "We build." }],
        text: "Our own products are where we put our principles into practice.",
        action: { label: "View Our Work", href: "/work", secondary: true },
        cardLink: "Explore the project",
      },
      process: {
        eyebrow: "How we operate",
        title: "From possibility to progress.",
        lede: "We look beyond delivery and consider what it takes for a solution to thrive over time.",
      },
      founders: {
        eyebrow: "Who we are",
        title: [{ text: "Small by design.", breakAfter: true }, { text: "Ambitious by nature." }],
        lede: "We’re Zach and Kerry, two complementary operators building Mythfits around a simple belief: capability matters more than size.",
        text: "We combine our strengths to solve meaningful problems, build sustainable solutions and create more value with fewer resources.",
        action: { label: "Get to Know Us", href: "/about" },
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
      examplesTitle: "What this could look like",
      approach: {
        eyebrow: "How we work",
        title: "Start with the outcome.",
        lede: "We agree on a practical scope, meaningful success criteria and clear responsibilities before work begins. Projects can stand alone or evolve into ongoing partnerships.",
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
      demonstratesLabel: "What it demonstrates:",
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
      people: {
        eyebrow: "The people behind Mythfits",
        title: "Two complementary operators.",
        text: "We believe good decisions happen close to the work. Our direct, multidisciplinary approach brings business understanding, technical execution and a human perspective together.",
      },
      philosophy: {
        eyebrow: "Our operating philosophy",
        title: "Purpose and progress belong together.",
        lede: "We pursue work that creates genuine value. Commercial success gives us the freedom to explore further, help underserved communities and make meaningful solutions accessible to more people.",
        values: [
          { title: "Resourcefulness", text: "Grow capability, not complexity." },
          { title: "Craftsmanship", text: "Create things we are proud to stand behind." },
          { title: "Independence", text: "Build a sustainable business with the freedom to do good." },
        ],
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
  form: {
    title: "Let’s talk.",
    intro:
      "Whether you’re improving an established business, supporting a community or building something new, we’re interested in the problem you want to solve.",
    nextTitle: "What happens next?",
    nextText:
      "We’ll explore the challenge, assess where our capabilities could make a difference and agree on a practical next step if there’s a fit.",
    requiredNote: "Fields are required unless marked optional.",
    optional: "(optional)",
    privacyNote:
      "We use what you share to understand your inquiry and reply. Leave out confidential details and other people’s personal information.",
    submit: "Start a Conversation",
    sending: "Sending your message…",
    successTitle: "Your message was received.",
    successBody: "Thank you. We’ll review what you shared and reply at the email you gave us.",
    another: "Send another message",
    tooLong: "Your message is too long to send. Shorten it and try again.",
    sendFailed: "We couldn’t send your message. Try again in a moment.",
    unreachable: "We couldn’t reach Mythfits. Check your connection and try again.",
    helpPlaceholder: "Choose a category",
    fields: {
      name: "Your name",
      email: "Email",
      organization: "Business or organization",
      help: "What type of help are you looking for?",
      message: "What are you trying to accomplish?",
    },
  },
};

export function headingText(segments) {
  return segments.map((segment) => segment.text.trim()).join(" ");
}
