import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // ==========================================
  // USERS
  // ==========================================
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@enolate.com" },
    update: {},
    create: {
      name: "Luye Admin",
      email: "admin@enolate.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  const userPassword = await bcrypt.hash("user1234", 12);
  const user1 = await prisma.user.upsert({
    where: { email: "user@example.com" },
    update: {},
    create: {
      name: "Sarah Johnson",
      email: "user@example.com",
      password: userPassword,
      role: "USER",
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: "mike@example.com" },
    update: {},
    create: {
      name: "Mike Chen",
      email: "mike@example.com",
      password: await bcrypt.hash("user1234", 12),
      role: "USER",
    },
  });

  const user3 = await prisma.user.upsert({
    where: { email: "emma@example.com" },
    update: {},
    create: {
      name: "Emma Williams",
      email: "emma@example.com",
      password: await bcrypt.hash("user1234", 12),
      role: "USER",
    },
  });

  const user4 = await prisma.user.upsert({
    where: { email: "james@example.com" },
    update: {},
    create: {
      name: "James Rodriguez",
      email: "james@example.com",
      password: await bcrypt.hash("user1234", 12),
      role: "USER",
    },
  });

  const user5 = await prisma.user.upsert({
    where: { email: "aisha@example.com" },
    update: {},
    create: {
      name: "Aisha Patel",
      email: "aisha@example.com",
      password: await bcrypt.hash("user1234", 12),
      role: "USER",
    },
  });

  console.log(`✓ Seeded 6 users (1 admin + 5 regular)`);

  // ==========================================
  // PACKAGES
  // ==========================================
  const pkg1 = await prisma.package.upsert({
    where: { slug: "content-starter-kit" },
    update: {},
    create: {
      title: "Content Starter Kit",
      slug: "content-starter-kit",
      description:
        "Everything you need to start creating content — templates, guides, and checklists.",
      longDescription:
        "The Content Starter Kit is your launchpad into the world of content creation. Whether you're starting a blog, YouTube channel, podcast, or social media brand, this free resource bundle gives you the foundational tools to plan, create, and publish with confidence.",
      type: "FREE_RESOURCE",
      price: 0,
      isActive: true,
      isFeatured: true,
      features: JSON.stringify([
        "Content planning template",
        "Platform selection guide",
        "Posting schedule checklist",
        "Hashtag strategy PDF",
      ]),
      order: 1,
    },
  });

  const pkg2 = await prisma.package.upsert({
    where: { slug: "content-mastery-course" },
    update: {},
    create: {
      title: "Content Mastery Course",
      slug: "content-mastery-course",
      description:
        "A structured self-paced course covering content strategy, creation, and growth.",
      longDescription:
        "Go from content beginner to confident creator with this comprehensive self-paced course. Across 12 structured modules, you'll learn how to develop a content strategy, create high-quality posts, grow your audience organically, and start monetizing your skills.",
      type: "COURSE",
      price: 49,
      isActive: true,
      isFeatured: true,
      features: JSON.stringify([
        "12 structured modules",
        "Downloadable worksheets",
        "Strategy templates",
        "Community access",
      ]),
      order: 2,
    },
  });

  const pkg3 = await prisma.package.upsert({
    where: { slug: "one-on-one-coaching" },
    update: {},
    create: {
      title: "1-on-1 Coaching Session",
      slug: "one-on-one-coaching",
      description:
        "Personalized coaching tailored to your content goals and challenges.",
      longDescription:
        "Get undivided attention and personalized guidance in a private 60-minute coaching session tailored entirely to your needs.",
      type: "ONE_ON_ONE",
      price: 99,
      isActive: true,
      isFeatured: true,
      features: JSON.stringify([
        "60-minute live session",
        "Personalized feedback",
        "Action plan document",
        "Follow-up email support",
      ]),
      order: 3,
    },
  });

  const pkg4 = await prisma.package.upsert({
    where: { slug: "creator-workshop" },
    update: {},
    create: {
      title: "Creator Workshop",
      slug: "creator-workshop",
      description:
        "Group session with fellow creators to learn, collaborate, and get feedback.",
      longDescription:
        "Join a small group of fellow creators for an interactive 90-minute workshop covering a focused topic with hands-on exercises and live feedback.",
      type: "GROUP_WORKSHOP",
      price: 39,
      isActive: true,
      isFeatured: false,
      features: JSON.stringify([
        "90-minute group session",
        "Interactive exercises",
        "Peer feedback rounds",
        "Workshop recording access",
      ]),
      order: 4,
    },
  });

  console.log(`✓ Seeded 4 packages`);

  // ==========================================
  // RESOURCES — Free Package
  // ==========================================
  await prisma.resource.upsert({
    where: { id: "res-1" },
    update: {},
    create: {
      id: "res-1",
      title: "Content Planning Template",
      description: "A comprehensive spreadsheet to plan your content calendar for the next 90 days.",
      type: "TEMPLATE",
      fileName: "content-planning-template.pdf",
      fileSize: 245000,
      order: 1,
      packageId: pkg1.id,
    },
  });
  await prisma.resource.upsert({
    where: { id: "res-2" },
    update: {},
    create: {
      id: "res-2",
      title: "Platform Selection Guide",
      description: "Find the perfect platform for your content niche with this decision framework.",
      type: "GUIDE",
      fileName: "platform-selection-guide.pdf",
      fileSize: 180000,
      order: 2,
      packageId: pkg1.id,
    },
  });
  await prisma.resource.upsert({
    where: { id: "res-3" },
    update: {},
    create: {
      id: "res-3",
      title: "Posting Schedule Checklist",
      description: "Weekly and monthly checklists to keep your content consistent.",
      type: "TEMPLATE",
      fileName: "posting-schedule-checklist.pdf",
      fileSize: 95000,
      order: 3,
      packageId: pkg1.id,
    },
  });
  await prisma.resource.upsert({
    where: { id: "res-4" },
    update: {},
    create: {
      id: "res-4",
      title: "Hashtag Strategy PDF",
      description: "Research-backed hashtag strategies for Instagram, TikTok, and LinkedIn.",
      type: "PDF",
      fileName: "hashtag-strategy.pdf",
      fileSize: 320000,
      order: 4,
      packageId: pkg1.id,
    },
  });

  // ==========================================
  // RESOURCES — Course
  // ==========================================
  const courseModules = [
    { title: "Module 1: Finding Your Niche", desc: "Identify your unique content angle and target audience." },
    { title: "Module 2: Content Strategy Blueprint", desc: "Build a sustainable content strategy from scratch." },
    { title: "Module 3: Writing Compelling Copy", desc: "Learn copywriting techniques that engage and convert." },
    { title: "Module 4: Visual Content Creation", desc: "Design eye-catching graphics and thumbnails without design skills." },
    { title: "Module 5: Video Content Basics", desc: "Shoot, edit, and publish quality videos with your phone." },
    { title: "Module 6: Social Media Algorithms", desc: "Understand how algorithms work and optimize your posts." },
    { title: "Module 7: Building Community", desc: "Grow and engage a loyal audience around your content." },
    { title: "Module 8: Email List Building", desc: "Create a newsletter that converts followers into fans." },
    { title: "Module 9: Collaboration & Networking", desc: "Partner with other creators to accelerate growth." },
    { title: "Module 10: Monetization Strategies", desc: "Turn your content into income streams." },
    { title: "Module 11: Analytics & Optimization", desc: "Read your data and iterate for better performance." },
    { title: "Module 12: Scaling Your Brand", desc: "Systems and processes to grow beyond solo content creation." },
  ];

  for (let i = 0; i < courseModules.length; i++) {
    await prisma.resource.upsert({
      where: { id: `res-course-${i + 1}` },
      update: {},
      create: {
        id: `res-course-${i + 1}`,
        title: courseModules[i].title,
        description: courseModules[i].desc,
        type: "TEMPLATE",
        fileName: `module-${i + 1}-worksheet.pdf`,
        fileSize: 150000 + (i + 1) * 20000,
        order: i + 1,
        packageId: pkg2.id,
      },
    });
  }

  // ==========================================
  // RESOURCES — 1-on-1 Coaching
  // ==========================================
  await prisma.resource.upsert({
    where: { id: "res-coaching-1" },
    update: {},
    create: {
      id: "res-coaching-1",
      title: "Pre-Session Questionnaire",
      description: "Fill this out before your session so we can make the most of our time together.",
      type: "TEMPLATE",
      fileName: "pre-session-questionnaire.pdf",
      fileSize: 85000,
      order: 1,
      packageId: pkg3.id,
    },
  });
  await prisma.resource.upsert({
    where: { id: "res-coaching-2" },
    update: {},
    create: {
      id: "res-coaching-2",
      title: "Action Plan Template",
      description: "Your personalized action plan will be filled in during and after the session.",
      type: "TEMPLATE",
      fileName: "action-plan-template.pdf",
      fileSize: 110000,
      order: 2,
      packageId: pkg3.id,
    },
  });
  await prisma.resource.upsert({
    where: { id: "res-coaching-3" },
    update: {},
    create: {
      id: "res-coaching-3",
      title: "Goal Tracking Worksheet",
      description: "Track your progress on the goals we set during your coaching session.",
      type: "TEMPLATE",
      fileName: "goal-tracking-worksheet.pdf",
      fileSize: 72000,
      order: 3,
      packageId: pkg3.id,
    },
  });

  // ==========================================
  // RESOURCES — Workshop
  // ==========================================
  await prisma.resource.upsert({
    where: { id: "res-workshop-1" },
    update: {},
    create: {
      id: "res-workshop-1",
      title: "Workshop Exercise Sheet",
      description: "Hands-on exercises for the interactive portions of the workshop.",
      type: "TEMPLATE",
      fileName: "workshop-exercises.pdf",
      fileSize: 130000,
      order: 1,
      packageId: pkg4.id,
    },
  });
  await prisma.resource.upsert({
    where: { id: "res-workshop-2" },
    update: {},
    create: {
      id: "res-workshop-2",
      title: "Peer Feedback Template",
      description: "Use this template to give and receive constructive feedback during the session.",
      type: "TEMPLATE",
      fileName: "peer-feedback-template.pdf",
      fileSize: 65000,
      order: 2,
      packageId: pkg4.id,
    },
  });

  console.log("✓ Seeded resources for all packages");

  // ==========================================
  // PURCHASES — Give users various packages
  // ==========================================
  // Sarah (user1) — owns free kit + course
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user1.id, packageId: pkg1.id } },
    update: {},
    create: { userId: user1.id, packageId: pkg1.id, status: "COMPLETED", amount: 0 },
  });
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user1.id, packageId: pkg2.id } },
    update: {},
    create: { userId: user1.id, packageId: pkg2.id, status: "COMPLETED", amount: 49, stripePaymentId: "pi_demo_001" },
  });

  // Mike (user2) — owns free kit
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user2.id, packageId: pkg1.id } },
    update: {},
    create: { userId: user2.id, packageId: pkg1.id, status: "COMPLETED", amount: 0 },
  });

  // Emma (user3) — owns free kit + 1-on-1 + workshop
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user3.id, packageId: pkg1.id } },
    update: {},
    create: { userId: user3.id, packageId: pkg1.id, status: "COMPLETED", amount: 0 },
  });
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user3.id, packageId: pkg3.id } },
    update: {},
    create: { userId: user3.id, packageId: pkg3.id, status: "COMPLETED", amount: 99, stripePaymentId: "pi_demo_002" },
  });
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user3.id, packageId: pkg4.id } },
    update: {},
    create: { userId: user3.id, packageId: pkg4.id, status: "COMPLETED", amount: 39, stripePaymentId: "pi_demo_003" },
  });

  // James (user4) — owns course
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user4.id, packageId: pkg2.id } },
    update: {},
    create: { userId: user4.id, packageId: pkg2.id, status: "COMPLETED", amount: 49, stripePaymentId: "pi_demo_004" },
  });

  // Aisha (user5) — owns free kit + course + coaching
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user5.id, packageId: pkg1.id } },
    update: {},
    create: { userId: user5.id, packageId: pkg1.id, status: "COMPLETED", amount: 0 },
  });
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user5.id, packageId: pkg2.id } },
    update: {},
    create: { userId: user5.id, packageId: pkg2.id, status: "COMPLETED", amount: 49, stripePaymentId: "pi_demo_005" },
  });
  await prisma.purchase.upsert({
    where: { userId_packageId: { userId: user5.id, packageId: pkg3.id } },
    update: {},
    create: { userId: user5.id, packageId: pkg3.id, status: "COMPLETED", amount: 99, stripePaymentId: "pi_demo_006" },
  });

  console.log("✓ Seeded purchases for users");

  // ==========================================
  // USER PROGRESS
  // ==========================================
  await prisma.userProgress.upsert({
    where: { userId_packageId: { userId: user1.id, packageId: pkg1.id } },
    update: {},
    create: { userId: user1.id, packageId: pkg1.id, status: "COMPLETED", completedResources: JSON.stringify(["res-1", "res-2", "res-3", "res-4"]) },
  });
  await prisma.userProgress.upsert({
    where: { userId_packageId: { userId: user1.id, packageId: pkg2.id } },
    update: {},
    create: { userId: user1.id, packageId: pkg2.id, status: "IN_PROGRESS", completedResources: JSON.stringify(["res-course-1", "res-course-2", "res-course-3", "res-course-4", "res-course-5"]) },
  });
  await prisma.userProgress.upsert({
    where: { userId_packageId: { userId: user2.id, packageId: pkg1.id } },
    update: {},
    create: { userId: user2.id, packageId: pkg1.id, status: "IN_PROGRESS", completedResources: JSON.stringify(["res-1"]) },
  });
  await prisma.userProgress.upsert({
    where: { userId_packageId: { userId: user3.id, packageId: pkg1.id } },
    update: {},
    create: { userId: user3.id, packageId: pkg1.id, status: "COMPLETED", completedResources: JSON.stringify(["res-1", "res-2", "res-3", "res-4"]) },
  });
  await prisma.userProgress.upsert({
    where: { userId_packageId: { userId: user3.id, packageId: pkg3.id } },
    update: {},
    create: { userId: user3.id, packageId: pkg3.id, status: "IN_PROGRESS", completedResources: JSON.stringify(["res-coaching-1"]) },
  });
  await prisma.userProgress.upsert({
    where: { userId_packageId: { userId: user5.id, packageId: pkg2.id } },
    update: {},
    create: { userId: user5.id, packageId: pkg2.id, status: "IN_PROGRESS", completedResources: JSON.stringify(["res-course-1", "res-course-2", "res-course-3"]) },
  });

  console.log("✓ Seeded user progress");

  // ==========================================
  // SESSION SLOTS
  // ==========================================
  const now = new Date();
  const nextWeek = (daysFromNow: number, hour: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + daysFromNow);
    d.setHours(hour, 0, 0, 0);
    return d;
  };

  const slot1 = await prisma.sessionSlot.upsert({
    where: { id: "slot-1" },
    update: {},
    create: {
      id: "slot-1",
      title: "1-on-1 Content Strategy Review",
      description: "Bring your current content and get personalized feedback on your strategy, audience targeting, and growth plan.",
      type: "ONE_ON_ONE",
      dateTime: nextWeek(3, 10),
      duration: 60,
      capacity: 1,
      meetingLink: "https://meet.google.com/abc-defg-hij",
      isActive: true,
    },
  });

  const slot2 = await prisma.sessionSlot.upsert({
    where: { id: "slot-2" },
    update: {},
    create: {
      id: "slot-2",
      title: "1-on-1 Brand Identity Deep Dive",
      description: "We'll work together to define your brand voice, visual identity, and messaging that resonates with your audience.",
      type: "ONE_ON_ONE",
      dateTime: nextWeek(4, 14),
      duration: 60,
      capacity: 1,
      meetingLink: "https://meet.google.com/klm-nopq-rst",
      isActive: true,
    },
  });

  const slot3 = await prisma.sessionSlot.upsert({
    where: { id: "slot-3" },
    update: {},
    create: {
      id: "slot-3",
      title: "Group Workshop: Reels & Short-Form Video",
      description: "Learn to create engaging short-form videos for Instagram Reels, TikTok, and YouTube Shorts. Hands-on practice included!",
      type: "GROUP_WORKSHOP",
      dateTime: nextWeek(5, 18),
      duration: 90,
      capacity: 8,
      meetingLink: "https://meet.google.com/uvw-xyz-123",
      isActive: true,
    },
  });

  const slot4 = await prisma.sessionSlot.upsert({
    where: { id: "slot-4" },
    update: {},
    create: {
      id: "slot-4",
      title: "1-on-1 Monetization Planning",
      description: "Map out your first (or next) revenue stream — sponsorships, digital products, or services.",
      type: "ONE_ON_ONE",
      dateTime: nextWeek(6, 11),
      duration: 60,
      capacity: 1,
      isActive: true,
    },
  });

  const slot5 = await prisma.sessionSlot.upsert({
    where: { id: "slot-5" },
    update: {},
    create: {
      id: "slot-5",
      title: "Group Workshop: Content Batch Creation",
      description: "Learn how to plan and create a week's worth of content in a single sitting. Walk away with ready-to-publish posts!",
      type: "GROUP_WORKSHOP",
      dateTime: nextWeek(8, 17),
      duration: 90,
      capacity: 10,
      meetingLink: "https://meet.google.com/def-ghi-456",
      isActive: true,
    },
  });

  const slot6 = await prisma.sessionSlot.upsert({
    where: { id: "slot-6" },
    update: {},
    create: {
      id: "slot-6",
      title: "1-on-1 Portfolio & Media Kit Review",
      description: "Get your portfolio or media kit reviewed and polished to attract brands and collaborations.",
      type: "ONE_ON_ONE",
      dateTime: nextWeek(10, 15),
      duration: 60,
      capacity: 1,
      isActive: true,
    },
  });

  // Past session (already happened)
  const pastSlot = await prisma.sessionSlot.upsert({
    where: { id: "slot-past-1" },
    update: {},
    create: {
      id: "slot-past-1",
      title: "Group Workshop: Instagram Growth Hacks",
      description: "Proven strategies to grow your Instagram following organically.",
      type: "GROUP_WORKSHOP",
      dateTime: nextWeek(-5, 18),
      duration: 90,
      capacity: 8,
      meetingLink: "https://meet.google.com/past-meet-123",
      isActive: false,
    },
  });

  console.log("✓ Seeded 7 session slots");

  // ==========================================
  // BOOKINGS
  // ==========================================
  await prisma.booking.upsert({
    where: { userId_sessionSlotId: { userId: user1.id, sessionSlotId: slot3.id } },
    update: {},
    create: { userId: user1.id, sessionSlotId: slot3.id, status: "CONFIRMED", notes: "Excited to learn about Reels!" },
  });
  await prisma.booking.upsert({
    where: { userId_sessionSlotId: { userId: user3.id, sessionSlotId: slot1.id } },
    update: {},
    create: { userId: user3.id, sessionSlotId: slot1.id, status: "CONFIRMED", notes: "I want to review my Instagram strategy." },
  });
  await prisma.booking.upsert({
    where: { userId_sessionSlotId: { userId: user3.id, sessionSlotId: slot3.id } },
    update: {},
    create: { userId: user3.id, sessionSlotId: slot3.id, status: "CONFIRMED" },
  });
  await prisma.booking.upsert({
    where: { userId_sessionSlotId: { userId: user5.id, sessionSlotId: slot5.id } },
    update: {},
    create: { userId: user5.id, sessionSlotId: slot5.id, status: "CONFIRMED", notes: "Looking forward to batch creating content!" },
  });
  await prisma.booking.upsert({
    where: { userId_sessionSlotId: { userId: user2.id, sessionSlotId: pastSlot.id } },
    update: {},
    create: { userId: user2.id, sessionSlotId: pastSlot.id, status: "CONFIRMED" },
  });
  await prisma.booking.upsert({
    where: { userId_sessionSlotId: { userId: user4.id, sessionSlotId: slot3.id } },
    update: {},
    create: { userId: user4.id, sessionSlotId: slot3.id, status: "CONFIRMED" },
  });

  console.log("✓ Seeded bookings");

  // ==========================================
  // EMAIL LOGS (dummy history)
  // ==========================================
  const emailLogs = [
    { userId: user1.id, type: "WELCOME", subject: "Welcome to Enolate Coaching!", status: "SENT" },
    { userId: user2.id, type: "WELCOME", subject: "Welcome to Enolate Coaching!", status: "SENT" },
    { userId: user3.id, type: "WELCOME", subject: "Welcome to Enolate Coaching!", status: "SENT" },
    { userId: user4.id, type: "WELCOME", subject: "Welcome to Enolate Coaching!", status: "SENT" },
    { userId: user5.id, type: "WELCOME", subject: "Welcome to Enolate Coaching!", status: "SENT" },
    { userId: user1.id, type: "PURCHASE_CONFIRMATION", subject: "You claimed Content Starter Kit!", status: "SENT" },
    { userId: user1.id, type: "PURCHASE_CONFIRMATION", subject: "Purchase confirmed: Content Mastery Course", status: "SENT" },
    { userId: user3.id, type: "PURCHASE_CONFIRMATION", subject: "Purchase confirmed: 1-on-1 Coaching Session", status: "SENT" },
    { userId: user5.id, type: "PURCHASE_CONFIRMATION", subject: "Purchase confirmed: Content Mastery Course", status: "SENT" },
    { userId: user5.id, type: "PURCHASE_CONFIRMATION", subject: "Purchase confirmed: 1-on-1 Coaching Session", status: "SENT" },
    { userId: user1.id, type: "MARKETING", subject: "New workshop available: Reels & Short-Form Video!", status: "SENT" },
    { userId: user2.id, type: "MARKETING", subject: "New workshop available: Reels & Short-Form Video!", status: "SENT" },
    { userId: user3.id, type: "MARKETING", subject: "New workshop available: Reels & Short-Form Video!", status: "SENT" },
    { userId: user4.id, type: "REMINDER", subject: "Your workshop is tomorrow!", status: "FAILED" },
  ];

  for (const log of emailLogs) {
    await prisma.emailLog.create({ data: log });
  }

  console.log("✓ Seeded email logs");
  console.log("\n✅ Seed complete! Test accounts:");
  console.log("   Admin: admin@enolate.com / admin123");
  console.log("   User:  user@example.com / user1234");
  console.log("   (All test users use password: user1234)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
