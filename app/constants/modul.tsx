import settings from "@/assets/images/icons/settings.svg";
import mailTick from "@/assets/images/icons/mailTick.svg";
import magicStick from "@/assets/images/icons/magicStick.svg";
import botIcon from "@/assets/images/icons/botIcon.svg";
import checklist from "@/assets/images/icons/checklist.svg";
import mailStar from "@/assets/images/icons/mailStar.svg";
import users from "@/assets/images/icons/users.svg";
import shield from "@/assets/images/icons/shield.svg";
import partner1 from "@/assets/images/partners/1.webp";
import partner2 from "@/assets/images/partners/2.webp";
import partner3 from "@/assets/images/partners/3.webp";
import partner4 from "@/assets/images/partners/4.webp";
import partner5 from "@/assets/images/partners/5.webp";
import partner6 from "@/assets/images/partners/6.webp";
import partner7 from "@/assets/images/partners/7.webp";
import partner8 from "@/assets/images/partners/8.webp";
import partner9 from "@/assets/images/partners/9.webp";
import partner10 from "@/assets/images/partners/10.webp";
import partner11 from "@/assets/images/partners/11.webp";
import recrut from "@/assets/images/about/recrut.svg";
import security from "@/assets/images/about/security.svg";
import assistant from "@/assets/images/about/assistant.svg";
import task from "@/assets/images/icons/task.svg";
import settingMail from "@/assets/images/icons/settingMail.svg";
import chatbot from "@/assets/images/icons/chatbot.svg";
import check from "@/assets/images/icons/check.svg";
import protectIcon1 from "@/assets/images/security/protect/1.svg";
import protectIcon2 from "@/assets/images/security/protect/2.svg";
import protectIcon3 from "@/assets/images/security/protect/3.svg";
import protectIcon4 from "@/assets/images/security/protect/4.svg";
import protectIcon5 from "@/assets/images/security/protect/5.svg";
import practicesIcon1 from "@/assets/images/security/practices/1.svg";
import practicesIcon2 from "@/assets/images/security/practices/2.svg";
import practicesIcon3 from "@/assets/images/security/practices/3.svg";

import { apple, googlePlay, trustIcon1, trustIcon2, trustIcon3, webIcon } from "./SVG";
export const whyList = [
  {
    id: "1",
    title: (
      <>
        Zero <br /> setup
      </>
    ),
    text: "It just works",
    icon: settings,
  },
  {
    id: "2",
    title: "Multi-provider support",
    text: "Keep all your existing accounts",
    icon: mailTick,
  },
  {
    id: "3",
    title: "Automatic intelligence",
    text: "Filtering, extraction, replies",
    icon: magicStick,
  },
  {
    id: "4",
    title: (
      <>
        Built-in AI <br /> assistant
      </>
    ),
    text: "Not bolted on",
    icon: botIcon,
  },
  {
    id: "5",
    title: (
      <>
        Actually reduces <br /> email volume
      </>
    ),
    text: "not just rearranges it",
    icon: checklist,
  },
  {
    id: "6",
    title: (
      <>
        Secure by <br /> design
      </>
    ),
    text: "SOC 2 certified, privacy-first",
    icon: shield,
  },
  {
    id: "7",
    title: (
      <>
        Full <br /> clarity
      </>
    ),
    text: "One app, every account, full clarity",
    icon: mailStar,
  },
  {
    id: "8",
    title: (
      <>
        Inbox built <br /> for people
      </>
    ),
    text: "Built for people with a lot going on",
    icon: users,
  },
];
export const partnersList = [
  { logo: partner1 },
  { logo: partner2 },
  { logo: partner3 },
  { logo: partner4 },
  { logo: partner5 },
  { logo: partner6 },
  { logo: partner7 },
  { logo: partner8 },
  { logo: partner9 },
  { logo: partner10 },
  { logo: partner11 },
  { logo: partner1 },
  { logo: partner2 },
  { logo: partner3 },
  { logo: partner4 },
  { logo: partner5 },
  { logo: partner6 },
  { logo: partner7 },
  { logo: partner8 },
  { logo: partner9 },
  { logo: partner10 },
  { logo: partner11 },
];
export const priceList = [
  {
    id: "1",
    title: "Single Account",
    text: "For your essential personal email.",
    price: 6.99,
    list: [
      {
        text: "Unlimited filtering",
      },
      {
        text: "Unlimited extraction",
      },
      {
        text: "Poly assistant",
      },
      {
        text: "@mly.life secure email",
      },

      {
        text: "All provider support",
      },
      {
        text: "Priority support",
      },
    ],
  },
  {
    id: "2",
    title: "Two Accounts",
    text: "For your essential personal email.",
    price: 8.99,
    list: [
      {
        text: "Unlimited filtering",
      },
      {
        text: "Unlimited extraction",
      },
      {
        text: "Poly assistant",
      },
      {
        text: "@mly.life secure email",
      },

      {
        text: "All provider support",
      },
      {
        text: "Priority support",
      },
    ],
  },
  {
    id: "3",
    title: "Five Accounts",
    text: "For your essential personal email.",
    price: 11.99,
    list: [
      {
        text: "Unlimited filtering",
      },
      {
        text: "Unlimited extraction",
      },
      {
        text: "Poly assistant",
      },
      {
        text: "@mly.life secure email",
      },

      {
        text: "All provider support",
      },
      {
        text: "Priority support",
      },
    ],
  },
];
export const assistList = [
  {
    title: "Clean inbox. Clear head.",
    subtitle: "Cleanbox — Only the emails that matter",
    description:
      "If it matters, Mailopoly makes sure you see it. If it’s noise, Mailopoly handles it quietly.",
    points: [
      "Accurate from day one",
      "No setup, no rules, no stress",
      "Notifications for real priorities",
      "One tap to teach it your preferences",
      "Your day stays organized, not overwhelmed",
    ],
  },
  {
    title: "We remind you about the things Future You will forget.",
    subtitle: "Instant information — no need to open emails",
    description:
      "Know everything important at a glance. Mailopoly automatically pulls out:",
    points: [
      "Invoice amounts",
      "Booking details",
      "Dates & times",
      "Meetings & events",
      "Delivery updates",
      "Attachments",
      "Tasks & actions",
    ],
  },
  {
    title: "Don’t type — decide. We’ll write it.",
    subtitle: "Replies written for you — in your voice",
    description: "Your style. Your tone. Your energy. Now automatic.",
    points: [
      "AI emails drafted instantly",
      "Sounds exactly like you",
      "Multiple suggestions available",
      "Edit or send in seconds",
      "Perfect for personal, work and side-hustle replies",
    ],
  },
  {
    title:
      "Poly knows your inbox, your schedule, and your priorities —  so it helps you get things done, not just answered.",
    subtitle: "Poly — your AI life assistant",
    description:
      "Your EA for life admin, side-hustles, bills, trips — everything.Ask Poly anything:",
    points: [
      "What do I need to pay this week?",
      "Summarise emails from my accountant.",
      "What are my upcoming flights?",
      "Draft a reply to Jess confirming Tuesday.",
    ],
  },
  {
    title: "Zero migration. Zero setup. Zero friction.",
    subtitle: "Works with every email account",
    description: "One place for your entire life.Works with:",
    points: [
      "Gmail",
      "Outlook",
      "Yahoo",
      "Hotmail",
      "Any IMAP provider",
      "Plus your private, secure @mly.life address.",
    ],
  },
];
export const benefitsList = [
  {
    id: "1",
    title: "Cleanbox",
    text: "See only what matters; reclaim your peace of mind",
  },
  {
    id: "2",
    title: "One-tap responses",
    text: "Reply in seconds, not minutes",
  },
  {
    id: "3",
    title: "Automatic filtering",
    text: "Zero setup, works immediately",
  },
  {
    id: "4",
    title: "Poly assistant",
    text: "Your entire digital life, searchable and manageable",
  },
  {
    id: "5",
    title: "Information extraction",
    text: "Know what's important at a glance",
  },
  {
    id: "6",
    title: "Universal integration",
    text: "One app for all your email accounts",
  },
];
export const betterList = [
  {
    id: "1",
    image: recrut,
    title: "User-first",
    text: "Build for real people, not corporations",
  },
  {
    id: "2",
    image: security,
    title: "Privacy-focused",
    text: "Your data is yours, period",
  },
  {
    id: "3",
    image: assistant,
    title: "Innovation-driven",
    text: "Push boundaries, don't accept status quo",
  },
];
export const whatList = [
  {
    id: "1",
    title: "Universal Provider Support",
    image: task,
    text: "Unlike Hey.com (locked to one provider), works with ALL email services. Gmail, Outlook, Yahoo, IMAP—all in one place. Plus your secure @mly.life address",
  },
  {
    id: "2",
    title: "True Zero-Setup Intelligence",
    image: settingMail,
    text: "Unlike Gmail/Outlook filters, requires no manual configuration. Works perfectly from day one. Gets even better with minimal feedback",
  },
  {
    id: "3",
    title: "AI Integration in Daily Workflow",
    image: chatbot,
    text: "Poly is where you already are: checking your email.  Gateway to making AI a daily habit for non-technical users",
  },
  {
    id: "4",
    title: "Task/Activity Hub",
    image: check,
    text: "Provides an easy to use, central hub for most daily tasks, includes Events/Calendar. Finance Manager. Actions Manager. Reply Manager. Work on it with Poly",
  },
];
export const inboxList = [
  {
    id: "1",
    title: "Universal Email Integration",
    list: [
      "Connect Gmail, Outlook, Yahoo, or any IMAP provider",
      "All accounts in one unified inbox",
      "Native apps for Android, iOS, and web",
      "Desktop app launching soon",
    ],
  },
  {
    id: "2",
    title: "Intelligent Cleanbox Filtering",
    list: [
      "95% accurate out of the box",
      "Learns user preferences with minimal input",
      "Notifications only for emails you want",
      "Time-based preferences (e.g., ski trip deals when planning a trip)",
      "Simple feedback: `Not this type` or `Move to Cleanbox`",
    ],
  },
  {
    id: "3",
    title: "Automatic Information Extraction",
    list: [
      "Invoice amounts and due dates",
      "Booking confirmations with all details",
      "Package tracking and delivery updates",
      "Event details and calendar items",
      "Action items and to-dos",
      "Financial summaries",
    ],
  },
  {
    id: "4",
    title: "Task & Activity Hub",
    list: [
      "Extracted from emails automatically",
      "Manage finances, events, actions",
      "Calendar integration",
      "Quick action buttons",
    ],
  },
  {
    id: "5",
    title: "AI-Powered Email Writing",
    list: [
      "Generates replies in your personal writing style",
      "Multiple response options",
      "Context-aware suggestions",
      "Voice input/output for composition and reading",
      "Email summarization (individual or groups)",
    ],
  },

  {
    id: "7",
    title: "Poly AI Assistant",
    list: [
      "Answers questions about your emails and life",
      "Searches entire email history instantly",
      "Collates, summarizes, finds and presents the results",
      "General knowledge questions",
      "Integrated into daily workflow",
      "Learns your habits and preferences",
    ],
  },
  {
    id: "8",
    title: "Secure @mly.life Email",
    list: [
      "Every user gets a Mailopoly email address",
      "100% secure, never leaves our servers (when sending between Mailopoly users)",
      "Verified sender identification (requires credit card)",
      "Anti-spam and anti-scam protection",
      "Optional: Only receive verified emails",
    ],
  },
  {
    id: "8",
    title: "Voice Capabilities",
    list: [
      "Compose emails by speaking",
      "Have emails read to you",
      "Voice-based email management",
    ],
  },
];
export const trustList = [
  {
    id: "1",
    icon: trustIcon1,
    title: "100%",
    text: "secure and verified",
  },
  {
    id: "2",
    icon: trustIcon2,
    title: "Private",
    text: "No external access",
  },
  {
    id: "2",
    icon: trustIcon2,
    title: "Protected",
    text: "No third-party access",
  },
  {
    id: "4",
    icon: trustIcon3,
    title: "Verified",
    text: "Verified sender identity",
  },
];
export const featuresList = [
  {
    id: "1",
    title: "Google Verified Provider",
  },
  {
    id: "2",
    title: "Zero Data Training",
  },
  {
    id: "2",
    title: "Works with Every Major Email Service",
  },
  {
    id: "4",
    title: "SOC 2 Certified",
  },
];
export const protectList = [
  {
    id: "1",
    title: "Independent third-party audit",
    icon: protectIcon1,
  },
  {
    id: "2",
    title: "Secure access controls",
    icon: protectIcon2,
  },
  {
    id: "2",
    title: "Strict data handling procedures",
    icon: protectIcon3,
  },
];
export const protectList2 = [
  {
    id: "1",
    title: "Encryption of data in transit and at rest",
    icon: protectIcon4,
  },
  {
    id: "2",
    title: "Regular security assessments",
    icon: protectIcon5,
  },
];
export const weneverList = [
  {
    id: "1",
    title: "Sell your data to third parties",
  },
  {
    id: "2",
    title: "Use your email to train general AI models",
  },
  {
    id: "3",
    title: "Share your information without your consent",
  },
];
export const wealwaysList = [
  {
    id: "1",
    title: "Encrypt your data at rest and in transit",
  },
  {
    id: "2",
    title: "Store data on secure AWS infrastructure with ISO certifications",
  },
  {
    id: "3",
    title: "Operate transparently under Australian Privacy Principles",
  },
];
export const practicesList = [
  {
    id: "1",
    title: "Data usage",
    text: "Your email data is used only to deliver and improve Mailopoly — never without your permission.",
    icon: practicesIcon1,
  },
  {
    id: "2",
    title: "Provider verification",
    text: "Approved Google OAuth provider, with Microsoft verification in progress — meeting strict platform security standards.",
    icon: practicesIcon2,
  },
  {
    id: "3",
    title: "Data retention & deletion",
    text: "Delete your data anytime. Emails are fully removed within 30 days after disconnecting your account.",
    icon: practicesIcon3,
  },
];
export const faqList = [
  {
    id: "1",
    question: "Does Mailopoly work with Gmail, Outlook, and other providers?",
    answer:
      "Yes. Mailopoly connects to Gmail, Outlook, Yahoo, and any IMAP-based email account.",
  },
  {
    id: "2",
    question: "Do I need to change my email address?",
    answer:
      "Yes. Mailopoly connects to Gmail, Outlook, Yahoo, and any IMAP-based email account.",
  },
  {
    id: "3",
    question: "Is my data secure?",
    answer:
      "Yes. Mailopoly connects to Gmail, Outlook, Yahoo, and any IMAP-based email account.",
  },
  {
    id: "4",
    question: "Can I try Mailopoly for free?",
    answer:
      "Yes. Mailopoly connects to Gmail, Outlook, Yahoo, and any IMAP-based email account.",
  },
  {
    id: "5",
    question: "How do I contact support?",
    answer:
      "Yes. Mailopoly connects to Gmail, Outlook, Yahoo, and any IMAP-based email account.",
  },
];
export const downloadList = [
  {
    id: "1",
    link: "#",
    icon: webIcon,
    title: "Web App",
    text: "Use Mailopoly directly in your browser",
  },
  {
    id: "2",
    link: "#",
    icon: apple,
    title: "iOS App",
    text: "Get Mailopoly on your iPhone and iPad",
  },
  {
    id: "3",
    link: "#",
    icon: googlePlay,
    title: "Android App",
    text: "Use Mailopoly on Android devices",
  },
];
