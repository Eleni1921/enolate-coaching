// TODO: Replace with database queries once Prisma + seeded data is ready

export interface SamplePackage {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  type: "FREE_RESOURCE" | "COURSE" | "ONE_ON_ONE" | "GROUP_WORKSHOP";
  price: number;
  isFeatured: boolean;
  features: string[];
  includes: string[];
}

export const samplePackages: SamplePackage[] = [
  {
    id: "1",
    slug: "content-starter-kit",
    title: "Content Starter Kit",
    description:
      "Everything you need to start creating content — templates, guides, and checklists.",
    longDescription:
      "The Content Starter Kit is your launchpad into the world of content creation. Whether you're starting a blog, YouTube channel, podcast, or social media brand, this free resource bundle gives you the foundational tools to plan, create, and publish with confidence. Each template and guide is battle-tested by real creators and designed to save you hours of trial and error.",
    type: "FREE_RESOURCE",
    price: 0,
    isFeatured: true,
    features: [
      "Content planning template",
      "Platform selection guide",
      "Posting schedule checklist",
      "Hashtag strategy PDF",
    ],
    includes: [
      "4 downloadable PDF resources",
      "Editable Google Docs templates",
      "Lifetime access to updates",
      "Access to community Discord",
    ],
  },
  {
    id: "2",
    slug: "content-mastery-course",
    title: "Content Mastery Course",
    description:
      "A structured self-paced course covering content strategy, creation, and growth.",
    longDescription:
      "Go from content beginner to confident creator with this comprehensive self-paced course. Across 12 structured modules, you'll learn how to develop a content strategy, create high-quality posts, grow your audience organically, and start monetizing your skills. Each module includes downloadable worksheets, real-world examples, and actionable steps you can implement immediately.",
    type: "COURSE",
    price: 49,
    isFeatured: true,
    features: [
      "12 structured modules",
      "Downloadable worksheets",
      "Strategy templates",
      "Community access",
    ],
    includes: [
      "12 in-depth learning modules",
      "20+ downloadable worksheets & templates",
      "Self-paced — learn on your schedule",
      "Lifetime access to course materials",
      "Free updates as new content is added",
      "Access to private community",
    ],
  },
  {
    id: "3",
    slug: "one-on-one-coaching",
    title: "1-on-1 Coaching Session",
    description:
      "Personalized coaching tailored to your content goals and challenges.",
    longDescription:
      "Get undivided attention and personalized guidance in a private 60-minute coaching session. Whether you're stuck on your content strategy, struggling with growth, or looking for expert feedback on your work, this session is tailored entirely to your needs. We'll meet live on Google Meet, and you'll walk away with a clear action plan and follow-up support to keep you on track.",
    type: "ONE_ON_ONE",
    price: 99,
    isFeatured: true,
    features: [
      "60-minute live session",
      "Personalized feedback",
      "Action plan document",
      "Follow-up email support",
    ],
    includes: [
      "60-minute private session via Google Meet",
      "Pre-session questionnaire to maximize time",
      "Personalized action plan (PDF)",
      "7 days of follow-up email support",
      "Session recording for your reference",
      "Priority booking for future sessions",
    ],
  },
  {
    id: "4",
    slug: "creator-workshop",
    title: "Creator Workshop",
    description:
      "Group session with fellow creators to learn, collaborate, and get feedback.",
    longDescription:
      "Join a small group of fellow creators for an interactive 90-minute workshop. Each session covers a focused topic — from content ideation to audience engagement — with hands-on exercises, group discussions, and live feedback rounds. It's the perfect blend of structured learning and community connection, designed to help you grow alongside peers who share your ambitions.",
    type: "GROUP_WORKSHOP",
    price: 39,
    isFeatured: false,
    features: [
      "90-minute group session",
      "Interactive exercises",
      "Peer feedback rounds",
      "Workshop recording access",
    ],
    includes: [
      "90-minute live group session via Google Meet",
      "Interactive exercises & breakout rooms",
      "Live feedback from coach and peers",
      "Workshop recording & materials",
      "Access to workshop community channel",
      "Certificate of completion",
    ],
  },
];

export const typeLabels: Record<string, string> = {
  FREE_RESOURCE: "Free Resource",
  COURSE: "Course",
  ONE_ON_ONE: "1-on-1 Coaching",
  GROUP_WORKSHOP: "Workshop",
};
