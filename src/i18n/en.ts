import type { Course, EntryId, SkillGroup, StatKey, Talk } from "@/types";

export interface EntryText {
  role: string;
  summary: string;
  /** One sentence with public numbers. */
  proof?: string;
  more: string[];
}

export interface Messages {
  title: string;
  nav: { companies: string; engineering: string; skills: string; contact: string };
  a11y: {
    skip: string;
    menu: string;
    language: string;
    sections: string;
    toDark: string;
    toLight: string;
  };
  hero: {
    headline: string;
    intro: string;
    email: string;
  };
  companies: { title: string; intro: string };
  engineering: { title: string; intro: string };
  entry: {
    more: string;
    visit: string;
    since: (year: string) => string;
    builtWith: string;
    stats: Record<StatKey, string>;
  };
  entries: Record<EntryId, EntryText>;
  skills: {
    title: string;
    groups: Record<SkillGroup, string>;
    peopleTitle: string;
    people: string[];
    languagesTitle: string;
    languages: string[];
  };
  learning: {
    talksTitle: string;
    talks: Record<Talk["id"], string>;
    educationTitle: string;
    courses: Record<Course["id"], string>;
  };
  contact: { title: string; text: string; copy: string; copied: string };
}

export const en: Messages = {
  title: "Software engineer and founder",
  nav: {
    companies: "Companies",
    engineering: "Experience",
    skills: "Skills",
    contact: "Contact",
  },
  a11y: {
    skip: "Skip to content",
    menu: "Menu",
    language: "Language",
    sections: "Sections",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
  },
  hero: {
    headline: "I build software, and the companies behind it.",
    intro:
      "I have worked in software since 2015, from farm machinery and retail to open-source blockchain tools. I also co-founded Tapper and Batatais Food, which help restaurants in Brazil sell and run their business.",
    email: "Email me",
  },
  companies: {
    title: "My companies",
    intro: "Companies I started, or joined as a partner.",
  },
  engineering: {
    title: "Experience",
    intro: "Jobs and contracts, newest first.",
  },
  entry: {
    more: "More details",
    visit: "Visit site",
    since: (year) => `Since ${year}`,
    builtWith: "Built with",
    stats: { orders: "orders", customers: "customers", installs: "installs", businesses: "businesses" },
  },
  entries: {
    kindweek: {
      role: "Co-founder and CTO",
      summary:
        "Booking software for businesses that work by appointment. You share your availability, clients book, and Kindweek handles credits, reminders and cancellations.",
      more: [
        "I designed the platform from the first line, built to grow without starting over.",
        "I share the business decisions too: where the product goes, how it scales and how we sell it.",
        "Trust comes first: a time slot can never be booked twice, and every credit change has a reason on record.",
        "Businesses can run their week by talking to an AI assistant, with the same rules as the app.",
        "Costs stay low today, with room to grow as customers arrive.",
      ],
    },
    replyos: {
      role: "Partner, infrastructure",
      summary:
        "AI agents that answer a business's customers on WhatsApp in seconds, using the business's own material, and pass to the team what needs a person. For sales and customer support.",
      more: [
        "I set up the infrastructure: low cost, but safe and reliable from day one.",
        "New versions go out the same way every time, without stopping the service.",
        "Alerts catch problems before customers notice them.",
      ],
    },
    "on-fire": {
      role: "Partner, management",
      summary:
        "A burger restaurant in Batatais that grills over fire, known for sweet-and-savory combinations no one else in town makes.",
      more: [
        "I run everything outside the kitchen: administration, finance, organization, marketing and technology.",
        "Before joining, I studied the business from the menu to the numbers, and turned what held it back into a plan.",
        "Every cost and every sale is on record, so prices and decisions come from data.",
        "I led the new brand: a shorter name ready for a bigger menu, a new identity and one clear signature.",
      ],
    },
    tapper: {
      role: "Co-founder and tech lead",
      summary:
        "A system that restaurants use to take orders and run the business: point of sale, digital menu, delivery, and an AI assistant that answers customers on WhatsApp.",
      more: [
        "I designed how every part fits together, from the counter to the kitchen to delivery.",
        "Offline first: a restaurant keeps selling when the internet drops, and nothing is lost when it comes back.",
        "As more restaurants joined, I studied where the platform was reaching its limits and led the plan to move it to a stronger foundation, one restaurant at a time, without stopping anyone's service.",
        "Monitoring shows problems before restaurants feel them.",
      ],
    },
    "batatais-food": {
      role: "Co-founder, part-time",
      summary:
        "The delivery app of Batatais, my home city, with the tools that local restaurants need to sell on it.",
      more: [
        "I designed the architecture that runs the whole operation, from the first order of the day to the last delivery.",
        "I set up the infrastructure underneath, ready for the busiest nights in town.",
        "I worked on both ends: the systems behind the scenes and the screens that customers and restaurants use every day, built in Vue and Flutter.",
        "That foundation has carried more than two million orders.",
      ],
    },
    "cardano-warriors": {
      role: "Co-founder and tech lead",
      summary:
        "One of the first collections created on the Cardano blockchain, made to become a role-playing game.",
      proof: "We launched a real-time beta of the game.",
      more: [
        "I designed the platform behind the game and led the team of designers and developers who built it.",
        "Items lived off the blockchain for speed, and players could turn any item into an NFT they truly own.",
        "The store handled sales spikes without ever selling the same item twice.",
        "Game results were protected, so scores could not be faked.",
      ],
    },
    iog: {
      role: "Developer experience engineer, six-month contract",
      summary:
        "Making it easier to start building on Cardano, with TapDano on a contract for IOG.",
      more: [
        "A tool that takes new developers from zero to a running project in one step.",
        "New getting-started lessons for the Cardano Developer Portal, with examples that are checked automatically so they keep working.",
      ],
    },
    txpipe: {
      role: "Software engineer",
      summary:
        "I built open-source tools for blockchain developers, including a cloud platform built from scratch.",
      more: [
        "Demeter: a cloud platform that gives developers ready-to-use Cardano services, so they can build without running their own servers. I built the parts that run and scale it.",
        "I built the gateways that control access and measure each customer's usage.",
        "Oura: a tool that reads blockchain data and delivers it to other systems as it happens.",
      ],
    },
    luizalabs: {
      role: "Software developer",
      summary:
        "Luizalabs is the tech team of Magalu, one of the largest retailers in Brazil. I built products for its physical stores.",
      more: [
        "Horus: counted people in stores using the security cameras, to show the marketing team the busiest times.",
        "In-store TVs: let marketing send campaigns to the screens of chosen stores.",
        "Remote selling: during the pandemic, customers could find a salesperson from the nearest store online.",
        "Maga Chat: one WhatsApp number for all salespeople, connected to their mobile point of sale.",
      ],
    },
    citel: {
      role: "Software developer",
      summary:
        "I worked on an e-commerce platform that connected stores to payment, marketplace and postal services in Brazil.",
      more: [
        "The platform was split into services so it could grow with demand.",
        "I worked on storing large amounts of store data and keeping product search fast.",
      ],
    },
    marispan: {
      role: "Software developer",
      summary:
        "My first job in IT, at a company that makes farm machinery for Brazil and other countries.",
      more: [
        "I helped design the company's computer network.",
        "With the IT manager, I took care of the computers, the network and the company's own data center.",
        "I built systems that helped engineers control projects and manufacturing tools.",
      ],
    },
  },
  skills: {
    title: "Skills",
    groups: {
      code: "Code",
      infrastructure: "Infrastructure",
      data: "Data and vision",
      blockchain: "Blockchain",
    },
    peopleTitle: "People",
    people: ["Leading teams", "product decisions", "public speaking"],
    languagesTitle: "Languages",
    languages: ["Portuguese (native)", "English (proficient)", "Spanish (intermediate)"],
  },
  learning: {
    talksTitle: "Talks",
    talks: {
      blockchain: "Blockchain",
      "company-week": "Company Week",
      uemg: "Minas Gerais State University",
      ifsuldeminas: "Federal Institute of Southern Minas Gerais",
    },
    educationTitle: "Education",
    courses: {
      mba: "MBA in Data Science and Machine Learning",
      systems: "Systems Analysis and Development",
      technical: "IT and Systems Development",
    },
  },
  contact: {
    title: "Let's talk",
    text: "About a contract, a product or a business idea. Write to me in English or Portuguese.",
    copy: "Copy email",
    copied: "Email copied",
  },
};
