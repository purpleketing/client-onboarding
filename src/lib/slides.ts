/**
 * The client onboarding deck. All visible copy lives in this file.
 *
 * RULE 1 (the referral slide is the exception, see its note): the text is the original PowerPoint's, word for word
 * ("Purple_Client_Onboarding_Guide_Final (3).pptx"). Do not rewrite, summarize
 * or add copy. The only differences are Alex's corrections, noted on each slide
 * in `review`.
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
  /** What changed against the original. Shown in the notes panel, never on the slide. */
  review: string;
}

export type Slide = Base &
  (
    | { kind: "cover"; kicker: string; title: string; text: string; photo: string; photoAlt: string }
    | {
        kind: "layers";
        kicker: string;
        title: string;
        you: { tag: string; text: string; items: string[] };
        purple: { tag: string; heading: string; items: string[] };
        closing: string;
      }
    | {
        kind: "pillars";
        title: string;
        subtitle: string;
        photo: string;
        photoAlt: string;
        items: { icon: IconName; title: string; text: string }[];
      }
    | {
        kind: "foundation";
        title: string;
        subtitle: string;
        photo: string;
        photoAlt: string;
        blocks: { icon: IconName; title: string; lines: string[] }[];
      }
    | {
        kind: "calendar";
        title: string;
        subtitle: string;
        weeks: number;
        calls: { week: number; label: string; tag?: string; text: string }[];
        note: string;
      }
    | { kind: "reasons"; title: string; subtitle: string; photo: string; photoAlt: string; items: { icon: IconName; text: string }[] }
    | {
        kind: "timeoff";
        title: string;
        pto: { kicker: string; value: number; unit: string; caption: string; items: string[] };
        holidays: { title: string; intro: string; items: string[]; closing: string };
      }
    | {
        kind: "billing";
        title: string;
        kicker: string;
        items: { icon: IconName; title: string; text: string }[];
        note: string;
      }
    | {
        kind: "referral";
        titleTop: string;
        titleBottom: string;
        intro: string;
        rewards: { amount: number; title: string; text: string }[];
        howTitle: string;
        steps: { icon: IconName; title: string; text: string }[];
        example: { url: string; image: string; imageAlt: string; caption: string };
        thanks: string;
      }
    | { kind: "contacts"; title: string; teams: { name: string; text: string; email: string; people: { name: string; photo: string; focus?: string }[] }[] }
    | { kind: "buyout"; kicker: string; title: string; before: string; amount: number; after: string }
  );

/** Footer line of the original deck, kept on every slide. */
export const deckFooter = "PURPLE  •  Client Onboarding Guide";

export const slides: Slide[] = [
  /* ---- original slide 1 ---- */
  {
    id: "welcome",
    label: "Welcome to Purple",
    tone: "light",
    review: "Original slide 1. Text unchanged.",
    kind: "cover",
    kicker: "CLIENT ONBOARDING GUIDE",
    title: "Welcome to Purple",
    text: "Everything you need to know about building a successful partnership with your Virtual Assistant.",
    photo: "/photos/team-garden.webp",
    photoAlt: "The Purple team at an outdoor gathering",
  },

  /* ---- original slide 2 ---- */
  {
    id: "our-role",
    label: "Our Role",
    tone: "light",
    review:
      "Original slide 2. Text unchanged. Alex's correction 1: shown as layers, the client on top leading the VA and Purple underneath as the extra layer of support.",
    kind: "layers",
    kicker: "Our Role",
    title: "We Support, You Lead",
    you: {
      tag: "You Lead",
      text: "You lead your VA's day-to-day work, ensuring alignment with your:",
      items: ["Goals", "Processes", "Priorities", "Company culture"],
    },
    purple: {
      tag: "We Support",
      heading: "PURPLE WILL:",
      items: [
        "Monitor attendance, timesheets, and time tracking",
        "Provide ongoing support, guidance, and coaching to your VA",
        "Maintain accountability through regular follow-ups and check-ins",
        "Assist with performance concerns, challenges, or communication issues",
        "Step in to support whenever we have visibility into the work",
      ],
    },
    closing:
      "Purple serves as your support and accountability partner, providing the structure and oversight needed for long-term success.",
  },

  /* ---- original slide 3 ---- */
  {
    id: "set-up",
    label: "Setting Your VA Up for Success",
    tone: "light",
    review:
      "Original slide 3. Alex's corrections 2 and 3: \"Schedule Confirmation\" removed, \"Weekly Meetings\" and \"Training & Ramp-Up\" kept. The subtitle now says \"Three pillars\" instead of \"Four pillars\".",
    kind: "pillars",
    title: "Setting Your VA Up for Success",
    subtitle: "Three pillars for a strong start",
    photo: "/photos/value.webp",
    photoAlt: "A virtual assistant working from her home desk with a headset",
    items: [
      {
        icon: "briefcase",
        title: "Role Expectations",
        text: "Tasks should align with the role and job description established during hiring. Tell us if responsibilities change significantly.",
      },
      {
        icon: "book",
        title: "Training & Ramp-Up",
        text: "Share SOPs, schedule onboarding sessions, and allow time for questions. A learning curve is normal as your VA learns your business.",
      },
      {
        icon: "calendar",
        title: "Weekly Meetings",
        text: "Hold a weekly check-in to review progress, align on priorities, and improve workflow. Consistency is key.",
      },
    ],
  },

  /* ---- original slide 4 ---- */
  {
    id: "foundation",
    label: "The Foundation of Success",
    tone: "light",
    review:
      "Original slide 4, with the original's errors corrected: \"three things\" is now \"two things\" (the slide lists two), \"client–VA\" uses a normal hyphen (the brand manual forbids long dashes), and the run-on lines are punctuated.",
    kind: "foundation",
    title: "The Foundation of Success",
    subtitle: "The most successful client-VA partnerships share two things in common",
    photo: "/photos/managed.webp",
    photoAlt: "A Purple team member on a call from his home office",
    blocks: [
      {
        icon: "chat",
        title: "Consistent Communication with your VA",
        lines: [
          "Meet with your VA every week to review priorities.",
          "Clarify expectations.",
          "Answer questions and ensure they have everything needed to succeed.",
        ],
      },
      {
        icon: "heart",
        title: "Regular Feedback with Purple",
        lines: [
          "Stay connected with us.",
          "Share what's going well, challenges, or opportunities for improvement so we can provide the right support and help your partnership thrive.",
        ],
      },
    ],
  },

  /* ---- original slide 5 ---- */
  {
    id: "check-ins",
    label: "Purple Check-In Schedule",
    tone: "light",
    review:
      "Original slide 5. Text unchanged. Alex's correction 4: shown as a 12-week calendar, without dates. The only new text is the week numbers.",
    kind: "calendar",
    title: "Purple Check-In Schedule",
    subtitle: "These touchpoints help us catch opportunities early and set both sides up for long-term success",
    weeks: 12,
    calls: [
      { week: 1, label: "Week 1", tag: "Required Call", text: "Initial feedback, onboarding progress, early questions" },
      { week: 3, label: "Week 3", tag: "Required Call", text: "Progress review and alignment check" },
      { week: 7, label: "Week 7", tag: "Performance Review", text: "Performance review and partnership review" },
      { week: 12, label: "Week 12+", text: "Additional check-ins as needed" },
    ],
    note: "The earlier we’re aware of a challenge, the more effectively we can help resolve it, reach out any time.",
  },

  /* ---- original slide 6 ---- */
  {
    id: "contact-purple",
    label: "When to Contact Purple",
    tone: "light",
    review: "Original slide 6. Text unchanged.",
    kind: "reasons",
    title: "When to Contact Purple",
    subtitle: "Please reach out whenever you need support regarding:",
    photo: "/photos/receive.webp",
    photoAlt: "A professional smiling at her laptop",
    items: [
      { icon: "chart", text: "Performance or productivity concerns" },
      { icon: "clock", text: "Attendance or reliability issues" },
      { icon: "briefcase", text: "Significant changes in responsibilities or scope" },
      { icon: "book", text: "Additional training or coaching needs" },
      { icon: "chat", text: "Questions about managing or developing your VA" },
    ],
  },

  /* ---- original slide 7 ---- */
  {
    id: "time-off",
    label: "Time Off & Availability",
    tone: "light",
    review: "Original slide 7. Text unchanged, laid out as bullet points so it reads faster.",
    kind: "timeoff",
    title: "Time Off & Availability",
    pto: {
      kicker: "PTO POLICY",
      value: 5,
      unit: "PTO days",
      caption: "Every 6 months for full-time VAs",
      items: [
        "Purple helps you plan ahead by ensuring clear communication about your VA's time off.",
        "If your company already has a PTO policy in place, please let us know so we can align with it.",
      ],
    },
    holidays: {
      title: "Holidays & Schedule Planning",
      intro: "At the start of the engagement, we’ll work together to determine:",
      items: ["Which holidays your VA will observe", "Whether those holidays will be paid or unpaid"],
      closing:
        "Please communicate any planned PTO, holidays, or schedule changes as early as possible, advance notice helps us coordinate coverage and maintain workflow continuity.",
    },
  },

  /* ---- original slide 8 ---- */
  {
    id: "billing",
    label: "Billing & Payments",
    tone: "light",
    review: "Original slide 8. Alex's correction 5: \"Prepayment\" removed. The rest of the text is unchanged.",
    kind: "billing",
    title: "Billing & Payments",
    kicker: "BILLING CYCLE & PAYMENT TERMS",
    items: [
      {
        icon: "invoice",
        title: "Invoice issued",
        text: "Your invoice will be sent by email on the last day of each month through QuickBooks.",
      },
      {
        icon: "repeat",
        title: "AutoPay",
        text: "AutoPay can be enabled starting with your first payment to ensure future invoices are paid automatically and on time.",
      },
    ],
    note: "Timely payments are essential. They allow us to pay our Virtual Assistants on time and recognize their commitment and hard work. Your prompt payment helps us maintain a smooth and reliable partnership for everyone.",
  },

  /* ---- original slide 10, rewritten for the referral link system (Tarek, 2026-11-25) ---- */
  {
    id: "referral",
    label: "Refer & Earn with Purple",
    tone: "light",
    review:
      "Original slide 10, rewritten on Tarek's instruction to match the referral system on gowithpurple.com: each partner gets a referral link, shares it, and the referral is tracked by the link. $100 bonus for the partner, $100 off the first month of the first VA for the new client (wording taken from the live partner page). The picture is a screenshot of the live Savvy STR Agents partner page. The bonus is paid after the new client's third month (Tarek, 2026-11-24). Dropped from the original: the $75 amount, the 30-day and 10-business-day conditions, \"new clients only\" and \"non-transferable\".",
    kind: "referral",
    titleTop: "REFER & EARN",
    titleBottom: "WITH PURPLE",
    intro:
      "Know a business owner, entrepreneur, or company that could use a Virtual Assistant to help grow their team? Refer them to Purple.",
    rewards: [
      {
        amount: 100,
        title: "bonus for you",
        text: "For every new client who hires through your link. Paid after their third month with Purple.",
      },
      {
        amount: 100,
        title: "off for them",
        text: "Their first month with their first Virtual Assistant. It applies once.",
      },
    ],
    howTitle: "HOW IT WORKS",
    steps: [
      { icon: "link", title: "1. Get your link", text: "Ask us and we set up your own referral page on gowithpurple.com." },
      { icon: "chat", title: "2. Share it", text: "Put it on your website or send it to someone you know." },
      { icon: "check", title: "3. That's it", text: "The referral is already attached to your link. You don't need to send us anything." },
    ],
    example: {
      url: "gowithpurple.com/partner/savvy-str-agents",
      image: "/photos/referral-page.webp",
      imageAlt:
        "The Savvy STR Agents referral page on gowithpurple.com: Referred by Savvy STR Agents, $100 off your first month with your first Virtual Assistant",
      caption: "Example: what your referral sees",
    },
    thanks: "Thank you for your trust in Purple.",
  },

  /* ---- original slide 11 ---- */
  {
    id: "contact",
    label: "Your Purple Team",
    tone: "light",
    review:
      "Original slide 11. Text unchanged except \"Leadership Team\", now \"CEO\" (Tarek, 2026-11-24). Team portraits and names added from the website.",
    kind: "contacts",
    title: "Your Purple Team & Points of Contact",
    teams: [
      {
        name: "Outsourcing Team",
        text: "VA performance, feedback, check-ins & general requests",
        email: "outsourcingteam@gowithpurple.com",
        people: [
          { name: "Andrea Flores", photo: "/photos/team/andrea.jpg" },
        ],
      },
      {
        name: "CEO",
        text: "Strategic discussions, partnerships & escalated concerns",
        email: "alex@gowithpurple.com",
        people: [{ name: "Alex Flores", photo: "/photos/team/alex.jpg", focus: "50% 12%" }],
      },
      {
        name: "Finance Team",
        text: "Invoices, payment methods & account balances",
        email: "finance@gowithpurple.com",
        people: [{ name: "Susana Galindo", photo: "/photos/team/susana.jpg", focus: "50% 21%" }],
      },
    ],
  },

  /* ---- original slide 9, moved to the very end (Alex's correction 6) ---- */
  {
    id: "buyout",
    label: "Buyout Policy",
    tone: "light",
    review:
      "Original slide 9. Text unchanged. Alex's correction 6: moved to the very end, after the contacts. Alex only shows it if the client asks.",
    kind: "buyout",
    kicker: "BUYOUT POLICY",
    title: "Ready to bring your VA in-house?",
    before:
      "After 12 consecutive months of active engagement, clients may hire their Purple VA directly for a one-time buyout fee of",
    amount: 5000,
    after: "Please notify Purple in advance to ensure a smooth transition.",
  },
];
