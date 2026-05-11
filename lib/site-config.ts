/**
 * Central configuration for this marketing site.
 * Duplicate this template per client and edit ONLY this file for copy, contact, colors, and services.
 */

export type TrustIcon = "shield" | "award" | "clock" | "heart";

export type Service = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role?: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type NavLink = {
  label: string;
  /** Matches `<section id="...">` on the page */
  sectionId: "services" | "about" | "contact";
};

export type TrustPoint = {
  title: string;
  description: string;
  icon: TrustIcon;
};

export const siteConfig = {
  companyName: "Summit Ridge Home Services",
  tagline:
    "Reliable repairs and seasonal maintenance for homeowners who want the job done right—the first time.",
  heroHeadline: "Quality workmanship. Honest pricing. Peace of mind.",
  heroSubheadline:
    "Licensed pros, clear communication, and work backed by a satisfaction-first promise—so you can get back to what matters.",
  phone: "(555) 555-0100",
  email: "hello@summitridgehomes.example",
  address: "1200 Main Street, Suite 200",
  city: "Austin",
  primaryColor: "#0A2540",
  accentColor: "#2563EB",
  sections: {
    services: "services",
    about: "about",
    contact: "contact",
  } as const,
  nav: [
    { label: "Services", sectionId: "services" },
    { label: "About", sectionId: "about" },
    { label: "Contact", sectionId: "contact" },
  ] satisfies NavLink[],
  ctas: {
    quote: "Get Free Quote",
    call: "Call Now",
  },
  aboutTitle: "Built on trust, driven by craft",
  aboutBody:
    "We treat your home like our own—showing up on time, protecting your space, and explaining options in plain language. From first call to final walkthrough, you will know what to expect.",
  services: [
    {
      title: "Emergency Repairs",
      description:
        "Fast response for urgent issues—leaks, electrical faults, and weather damage—with temporary protection until a permanent fix is complete.",
    },
    {
      title: "Preventive Maintenance",
      description:
        "Seasonal tune-ups and inspections that catch small problems early, extend system life, and keep warranties in good standing.",
    },
    {
      title: "Installations & Upgrades",
      description:
        "Clean installs for fixtures, appliances, and efficiency upgrades—permit-ready documentation and code-compliant workmanship.",
    },
    {
      title: "Home Safety Checks",
      description:
        "Pointed assessments for common risk areas with a prioritized checklist you can act on immediately or plan over time.",
    },
    {
      title: "Outdoor & Seasonal Prep",
      description:
        "Weatherization, drainage, and exterior details that protect your foundation and curb appeal through changing seasons.",
    },
    {
      title: "Concierge Scheduling",
      description:
        "We coordinate multi-step projects for you—clear timelines, accountable milestones, and proactive updates at every stage.",
    },
  ] satisfies Service[],
  trustPoints: [
    {
      title: "Licensed & Insured",
      description:
        "Carry the coverage and credentials your property deserves—documented and available on request.",
      icon: "shield",
    },
    {
      title: "15+ Years Experience",
      description:
        "Seasoned technicians with repeatable processes—fewer surprises and higher first-time fix rates.",
      icon: "award",
    },
    {
      title: "Same-Day Service",
      description:
        "Where scheduling allows, we prioritize urgent needs and communicate realistic arrival windows.",
      icon: "clock",
    },
    {
      title: "100% Satisfaction",
      description:
        "If something is not right, we make it right—clear standards and respectful follow-through.",
      icon: "heart",
    },
  ] satisfies TrustPoint[],
  testimonials: [
    {
      quote:
        "They showed up on time, explained every option, and left the workspace cleaner than they found it. I have already recommended them to neighbors.",
      author: "Jordan M.",
      role: "Homeowner",
    },
    {
      quote:
        "Clear pricing, no pressure, and workmanship that held up through a rough winter. This is the team I will call again.",
      author: "Priya S.",
      role: "Property Manager",
    },
    {
      quote:
        "Responsive, professional, and detail-oriented. They coordinated permits and inspections without me chasing anyone.",
      author: "Alex R.",
      role: "Small Business Owner",
    },
  ] satisfies Testimonial[],
  social: [
    { label: "Facebook", href: "https://facebook.com/your-page" },
    { label: "Google Business", href: "https://maps.google.com/?q=your-business" },
  ] satisfies SocialLink[],
  /** Replace with your Formspree form endpoint: https://formspree.io/ */
  contactFormAction: "https://formspree.io/f/xxxxxxxx",
  servicesIntro:
    "From urgent fixes to proactive maintenance, we keep your home comfortable, safe, and ready for whatever comes next.",
  headings: {
    services: "Services tailored to your home",
    whyChoose: "Why homeowners choose us",
    testimonials: "Loved by local customers",
    contact: "Request your free quote",
  },
  testimonialsSubheadline:
    "Real feedback from people who value clear communication and careful work.",
  contactIntro:
    "Tell us what you need—we will follow up promptly with next steps and scheduling options.",
  contactPhoneBlurb: "Prefer the phone?",
  contactForm: {
    nameLabel: "Full name",
    emailLabel: "Email",
    phoneLabel: "Phone",
    messageLabel: "How can we help?",
    submitLabel: "Send message",
  },
  footerTechLabel: "Built with Next.js",
  footerTechHref: "https://nextjs.org",
} as const;

export type SiteConfig = typeof siteConfig;

/** `tel:` link derived from configured phone number (US-friendly). */
export function buildTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "tel:";
  const normalized = digits.length === 10 ? `1${digits}` : digits;
  return `tel:+${normalized}`;
}
