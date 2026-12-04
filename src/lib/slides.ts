/**
 * The client onboarding deck ("Welcome to Purple"). All visible copy lives in
 * this file.
 *
 * Alex presents it on the client's first day, as a talk: the slides carry short
 * cards and bullets and she explains the rest. Less is more. Built from the
 * original "Client Onboarding Guide" PowerPoint, then trimmed with Alex and
 * Sue's corrections of 2026-12-02. Each slide's `review` note records what
 * changed, and shows in the presenter's review notes (N).
 *
 * Copy rules: no long dashes, LATAM in capitals, no "X, not Y" lines.
 * Inline markup: ==text== draws the lilac highlighter behind the words.
 * Anything still to come from Alex is a visible placeholder: see `placeholder`.
 */

export type IconName =
  | "check"
  | "calendar"
  | "book"
  | "chat"
  | "user"
  | "heart"
  | "clock"
  | "briefcase"
  | "invoice"
  | "repeat"
  | "sun"
  | "bell"
  | "shield"
  | "chart"
  | "link"
  | "gift";

export type Tone = "light" | "dark";

interface Base {
  id: string;
  /** Name in the menu. */
  label: string;
  /** Light or dark surface. Drives the colour of the slide chrome. */
  tone: Tone;
  /** What changed. Shown in the review notes panel, never on the slide. */
  review: string;
}

export interface Step {
  icon: IconName;
  title: string;
  text?: string;
}

export type Slide = Base &
  (
    | { kind: "cover"; kicker: string; title: string; text: string; photo: string; photoAlt: string }
    | {
        kind: "layers";
        kicker: string;
        title: string;
        closing: string;
        cards: { tag: string; icon: IconName; text: string; items: string[] }[];
      }
    | {
        kind: "setup";
        kicker: string;
        title: string;
        photo: string;
        photoAlt: string;
        icon: IconName;
        heading: string;
        text: string;
      }
    | { kind: "training"; kicker: string; title: string; items: Step[] }
    | {
        kind: "foundation";
        title: string;
        photo: string;
        photoAlt: string;
        parts: { icon: IconName; phrase: string; who: string; items: string[] }[];
      }
    | {
        kind: "timeline";
        title: string;
        subtitle: string;
        months: string[];
        weeks: number;
        calls: { week: number; label: string; tag?: string; text: string; place: "above" | "below" }[];
        note: string;
      }
    | { kind: "anytime"; kicker: string; word: string; text: string; listTitle: string; items: { icon: IconName; text: string }[] }
    | {
        kind: "timeoff";
        title: string;
        cards: {
          icon: IconName;
          title: string;
          feature: { value: number; unit: string; caption: string } | { placeholder: string; caption: string };
          items: string[];
        }[];
      }
    | {
        kind: "billing";
        kicker: string;
        title: string;
        steps: { icon: IconName; when: string; text: string }[];
        autopay: string;
        thanks: string;
      }
    | {
        kind: "referral";
        titleTop: string;
        titleBottom: string;
        intro: string;
        rewards: { amount: number; title: string; text: string }[];
        waysTitle: string;
        ways: string[];
        thanks: string;
      }
    | {
        kind: "affiliate";
        kicker: string;
        title: string;
        lead: string;
        steps: Step[];
        example: { url: string; image: string; imageAlt: string; caption: string };
      }
    | {
        kind: "contacts";
        title: string;
        teams: {
          name: string;
          text: string;
          /** The address, or a placeholder while the new one is created. */
          email: string | { placeholder: string };
          people: { name: string; photo: string; focus?: string }[];
        }[];
      }
    | { kind: "buyout"; kicker: string; title: string; before: string; amount: number; after: string }
  );

/** Footer line of the original deck, kept on every slide. */
export const deckFooter = "PURPLE  •  Client Onboarding Guide";

export const slides: Slide[] = [
  {
    id: "welcome",
    label: "Welcome to Purple",
    tone: "light",
    review: "Original slide 1. Dec 2: \"partnership(s)\" and \"Virtual Assistant(s)\" in plural, since a client can have several VAs. Photo kept.",
    kind: "cover",
    kicker: "CLIENT ONBOARDING GUIDE",
    title: "Welcome to Purple",
    text: "Everything you need to know about building successful partnership(s) with your Virtual Assistant(s).",
    photo: "/photos/team-garden.webp",
    photoAlt: "The Purple team at an outdoor gathering",
  },

  {
    id: "our-role",
    label: "Our Role",
    tone: "light",
    review:
      "Original slide 2. Dec 2: \"Deliverables\" added to what the client leads. \"We Support\" is now a card in the same format as \"You Lead\", with short concepts instead of the long list (Alex explains the rest). \"Timesheets\" removed: it no longer exists and repeated time tracking.",
    kind: "layers",
    kicker: "Our Role",
    title: "We Support, You Lead",
    closing:
      "Purple serves as your support and accountability partner, providing the structure and oversight needed for long-term success.",
    cards: [
      {
        tag: "You Lead",
        icon: "user",
        text: "You lead your VA's day-to-day work, ensuring alignment with your:",
        items: ["Goals", "Processes", "Priorities", "Company culture", "Deliverables"],
      },
      {
        tag: "We Support",
        icon: "shield",
        text: "Purple supports you and your VA with:",
        items: ["Attendance & time tracking", "Ongoing support", "Coaching", "Accountability", "Check-ins"],
      },
    ],
  },

  {
    id: "set-up",
    label: "Setting Your VA Up for Success",
    tone: "light",
    review:
      "Original slide 3 (Role Expectations). Dec 2: content kept, softer layout, and \"Tell us if responsibilities change significantly\" highlighted. Training & Ramp-Up and Weekly Meetings moved to their own slide.",
    kind: "setup",
    kicker: "A strong start",
    title: "Setting Your VA Up for Success",
    photo: "/photos/value.webp",
    photoAlt: "A virtual assistant working from her home desk with a headset",
    icon: "briefcase",
    heading: "Role Expectations",
    text: "Tasks should align with the role and job description established during hiring. ==Tell us if responsibilities change significantly.==",
  },

  {
    id: "training",
    label: "Training & Ramp-Up",
    tone: "light",
    review:
      "Original slide 3 (Training & Ramp-Up and Weekly Meetings). Dec 2: the paragraphs became three short points: Share SOPs, Onboarding sessions, Weekly meetings. The small line under each point is new.",
    kind: "training",
    kicker: "The first weeks",
    title: "Training & Ramp-Up",
    items: [
      { icon: "book", title: "Share SOPs", text: "Your processes and tools" },
      { icon: "chat", title: "Onboarding sessions", text: "With time for questions" },
      { icon: "calendar", title: "Weekly meetings", text: "Check-ins to review progress" },
    ],
  },

  {
    id: "foundation",
    label: "The Foundation of Success",
    tone: "light",
    review:
      "Original slide 4. Dec 2: the long text is gone. The slide is now one idea: consistent communication + regular feedback, with the lilac highlighter. New photo: someone working remotely on a call. The short points under each idea come from the original text.",
    kind: "foundation",
    title: "The Foundation of Success",
    photo: "/photos/managed.webp",
    photoAlt: "A remote professional on a video call from his home office",
    parts: [
      {
        icon: "chat",
        phrase: "Consistent communication",
        who: "with your VA",
        items: ["Weekly meetings", "Clear expectations", "Answered questions"],
      },
      {
        icon: "heart",
        phrase: "Regular feedback",
        who: "with Purple",
        items: ["What's going well", "Challenges", "Opportunities"],
      },
    ],
  },

  {
    id: "check-ins",
    label: "Purple Check-In Schedule",
    tone: "light",
    review:
      "Original slide 5. Dec 2: the monthly calendar confused (week 3 sat above week 7), so it is now a 3-month timeline, January to April, with circles on weeks 1, 3, 7 and 12. The month names are only an example. Subtitle and closing note shortened.",
    kind: "timeline",
    title: "Purple Check-In Schedule",
    subtitle: "Four touchpoints in your first 3 months.",
    months: ["January", "February", "March", "April"],
    weeks: 12,
    calls: [
      { week: 1, label: "Week 1", tag: "Required call", text: "Initial feedback, onboarding progress, early questions", place: "below" },
      { week: 3, label: "Week 3", tag: "Required call", text: "Progress review and alignment check", place: "above" },
      { week: 7, label: "Week 7", tag: "Performance review", text: "Performance and partnership review", place: "below" },
      { week: 12, label: "Week 12+", text: "Additional check-ins as needed", place: "above" },
    ],
    note: "Reach out anytime: before, after or in between.",
  },

  {
    id: "contact-purple",
    label: "When to Contact Purple",
    tone: "light",
    review:
      "Original slide 6. Dec 2 (first draft, Alex reviews it): \"Anytime\" is the main message, and the reasons are cut to a few words each. Photo removed.",
    kind: "anytime",
    kicker: "When to contact Purple",
    word: "Anytime.",
    text: "For any reason, big or small. We want to hear from you.",
    listTitle: "For example",
    items: [
      { icon: "chart", text: "Performance or productivity" },
      { icon: "clock", text: "Attendance or reliability" },
      { icon: "briefcase", text: "Changes in responsibilities" },
      { icon: "book", text: "Training or coaching" },
      { icon: "chat", text: "Questions about your VA" },
    ],
  },

  {
    id: "time-off",
    label: "Time Off & Availability",
    tone: "light",
    review:
      "Original slide 7. Dec 2: PTO and Holidays stay separate but now share one design, so they read as a pair. PTO uses \"PTO Policy\" only. \"Purple helps you plan ahead\" and the long \"please communicate...\" line are gone; the PTO points are shorter. Holidays is two questions plus a placeholder for Alex's holiday list.",
    kind: "timeoff",
    title: "Time Off & Availability",
    cards: [
      {
        icon: "calendar",
        title: "PTO Policy",
        feature: { value: 5, unit: "days", caption: "Every 6 months, full-time VAs" },
        items: ["We'll notify you in advance", "We adapt to your PTO policy"],
      },
      {
        icon: "sun",
        title: "Holidays",
        feature: { placeholder: "Holiday list: coming from Alex", caption: "Agreed together at the start" },
        items: ["What holidays do they observe?", "Are they paid or unpaid?"],
      },
    ],
  },

  {
    id: "billing",
    label: "Billing & Payments",
    tone: "light",
    review:
      "Original slide 8. Dec 2: replaced with Alex and Sue's points: invoice on the last day of the month via QuickBooks, payment due by the 5th, service cut off on the 10th if unpaid, and a one-line AutoPay mention (Sue). The long \"Timely payments are essential\" text became a short thank-you.",
    kind: "billing",
    kicker: "BILLING CYCLE & PAYMENT TERMS",
    title: "Billing & Payments",
    steps: [
      { icon: "invoice", when: "Last day of the month", text: "Invoice sent via QuickBooks" },
      { icon: "calendar", when: "5th of the month", text: "Payment due" },
      { icon: "bell", when: "10th of the month", text: "Service is cut off if payment has not been received" },
    ],
    autopay: "AutoPay available to make your payments easier",
    thanks: "We appreciate you paying on time",
  },

  {
    id: "referral",
    label: "Refer & Earn with Purple",
    tone: "light",
    review:
      "Original slide 10, on the current $100 program. Dec 2: \"How it works\" (the affiliate link) moved to its own slide, because clients can refer anyone without a link: by WhatsApp, Facebook or an introduction. Friendly tone. The bonus is paid after the new client's third month (Tarek, 2026-11-24).",
    kind: "referral",
    titleTop: "REFER & EARN",
    titleBottom: "WITH PURPLE",
    intro: "Know someone who could use a Virtual Assistant? Introduce them to Purple.",
    rewards: [
      { amount: 100, title: "bonus for you", text: "For every new client you refer. Paid after their third month with Purple." },
      { amount: 100, title: "off for them", text: "Their first month with their first Virtual Assistant. One time." },
    ],
    waysTitle: "Refer any way you like",
    ways: ["WhatsApp", "Facebook", "Email", "A quick introduction"],
    thanks: "Thank you for your trust in Purple.",
  },

  {
    id: "affiliate",
    label: "Affiliate Link (optional)",
    tone: "light",
    review:
      "New slide, split from Refer & Earn on Dec 2. Optional: Alex shows it when there is time. The link is an extra for bigger businesses with a website or audience. The picture is the live Savvy STR Agents partner page on gowithpurple.com.",
    kind: "affiliate",
    kicker: "Affiliate program",
    title: "Want to be an affiliate?",
    lead: "A nice extra if you have a website, a newsletter or a big network.",
    steps: [
      { icon: "link", title: "Get your link", text: "We set up your own page on gowithpurple.com." },
      { icon: "chat", title: "Share it", text: "On your website, socials or newsletter." },
      { icon: "check", title: "That's it", text: "Every referral through your link reaches us." },
    ],
    example: {
      url: "gowithpurple.com/partner/savvy-str-agents",
      image: "/photos/referral-page.webp",
      imageAlt:
        "The Savvy STR Agents referral page on gowithpurple.com: Referred by Savvy STR Agents, $100 off your first month with your first Virtual Assistant",
      caption: "Example: what your referral sees",
    },
  },

  {
    id: "contact",
    label: "Your Purple Team",
    tone: "light",
    review:
      "Original slide 11. Dec 2: Andrea's role is now HR Project Manager, with a placeholder for the new, shorter contact email Alex is creating. Alex: \"Escalated concerns\" removed. Finance: \"Billing & payroll\".",
    kind: "contacts",
    title: "Your Purple Team & Points of Contact",
    teams: [
      {
        name: "HR Project Manager",
        text: "VA performance, feedback, check-ins & general requests",
        email: { placeholder: "New email: coming from Alex" },
        people: [{ name: "Andrea Flores", photo: "/photos/team/andrea.jpg" }],
      },
      {
        name: "CEO",
        text: "Strategic discussions & partnerships",
        email: "alex@gowithpurple.com",
        people: [{ name: "Alex Flores", photo: "/photos/team/alex.jpg", focus: "50% 12%" }],
      },
      {
        name: "Finance",
        text: "Billing & payroll",
        email: "finance@gowithpurple.com",
        people: [{ name: "Susana Galindo", photo: "/photos/team/susana.jpg", focus: "50% 21%" }],
      },
    ],
  },

  {
    id: "buyout",
    label: "Buyout Policy",
    tone: "light",
    review: "Original slide 9, unchanged. Kept at the very end: Alex only shows it if the client asks.",
    kind: "buyout",
    kicker: "BUYOUT POLICY",
    title: "Ready to bring your VA in-house?",
    before:
      "After 12 consecutive months of active engagement, clients may hire their Purple VA directly for a one-time buyout fee of",
    amount: 5000,
    after: "Please notify Purple in advance to ensure a smooth transition.",
  },
];
