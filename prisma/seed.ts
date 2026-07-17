import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

function generateReferralCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
  return code;
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminPassword = await bcrypt.hash("admin123", 12);
  const userPassword = await bcrypt.hash("user1234", 12);

  // Admin
  const admin = await prisma.user.upsert({
    where: { email: "admin@ewealth.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@ewealth.com",
      passwordHash: adminPassword,
      role: "ADMIN",
      status: "ACTIVE",
      referralCode: generateReferralCode(),
      wallet: {
        create: { availableBalance: 0, pendingBalance: 0, totalEarned: 0, totalWithdrawn: 0 },
      },
    },
  });

  // Demo users
  const demoUsers = [];
  for (let i = 1; i <= 10; i++) {
    const user = await prisma.user.upsert({
      where: { email: `user${i}@ewealth.com` },
      update: {},
      create: {
        name: `User ${i}`,
        email: `user${i}@ewealth.com`,
        passwordHash: userPassword,
        role: "USER",
        status: "ACTIVE",
        referralCode: generateReferralCode(),
        wallet: {
          create: {
            availableBalance: Math.floor(Math.random() * 5000),
            pendingBalance: Math.floor(Math.random() * 1000),
            totalEarned: Math.floor(Math.random() * 10000),
            totalWithdrawn: Math.floor(Math.random() * 3000),
          },
        },
      },
    });
    demoUsers.push(user);
  }

  // Offerwall providers
  const providers = ["CPX Research", "AdGate Media", "OfferToro", "Lootably"];
  for (const name of providers) {
    await prisma.offerwallProvider.upsert({
      where: { name },
      update: {},
      create: { name, status: "ACTIVE" },
    });
  }

  // Demo tasks
  const taskData = [
    { title: "Complete Market Research Survey", description: "Share your opinions on consumer products", category: "Surveys", reward: 250, timeEstimate: "10-15 mins" },
    { title: "Install Fitness App", description: "Download and sign up for the FitLife app", category: "App Installs", reward: 150, timeEstimate: "3-5 mins" },
    { title: "Sign Up for Newsletter", description: "Subscribe to the Daily Finance newsletter", category: "Sign-Ups", reward: 100, timeEstimate: "2 mins" },
    { title: "Watch Product Review Video", description: "Watch a 5-minute product review video", category: "Videos", reward: 80, timeEstimate: "5 mins" },
    { title: "Follow Social Media Account", description: "Follow E-Wealth on Twitter and Instagram", category: "Social Tasks", reward: 120, timeEstimate: "2 mins" },
    { title: "Complete Tech Survey", description: "Tell us about your tech preferences", category: "Surveys", reward: 300, timeEstimate: "15-20 mins" },
    { title: "Install Shopping App", description: "Download and register on ShopEasy", category: "App Installs", reward: 200, timeEstimate: "5 mins" },
    { title: "Sign Up for Cloud Storage", description: "Create a free account on CloudBox", category: "Sign-Ups", reward: 180, timeEstimate: "3 mins" },
    { title: "Watch Cooking Tutorial", description: "Watch a 10-minute cooking tutorial", category: "Videos", reward: 100, timeEstimate: "10 mins" },
    { title: "Join Discord Server", description: "Join the E-Wealth community Discord", category: "Social Tasks", reward: 90, timeEstimate: "2 mins" },
    { title: "Health & Wellness Survey", description: "Answer questions about your health habits", category: "Surveys", reward: 350, timeEstimate: "20 mins" },
    { title: "Install Gaming App", description: "Download and play the first level of ArcadeBlast", category: "App Installs", reward: 250, timeEstimate: "10 mins" },
    { title: "Sign Up for Streaming Service", description: "Create a free trial on StreamFlix", category: "Sign-Ups", reward: 220, timeEstimate: "5 mins" },
    { title: "Watch Educational Video", description: "Watch a 15-minute educational documentary", category: "Videos", reward: 150, timeEstimate: "15 mins" },
    { title: "Share on Facebook", description: "Share E-Wealth with your Facebook friends", category: "Social Tasks", reward: 130, timeEstimate: "2 mins" },
    { title: "Financial Habits Survey", description: "Share your financial habits and preferences", category: "Surveys", reward: 400, timeEstimate: "25 mins" },
    { title: "Install Photo Editor App", description: "Download and try PicMaster photo editor", category: "App Installs", reward: 180, timeEstimate: "5 mins" },
    { title: "Sign Up for Email Service", description: "Create a free MailPro account", category: "Sign-Ups", reward: 160, timeEstimate: "3 mins" },
    { title: "Watch Tech Review", description: "Watch a review of the latest smartphone", category: "Videos", reward: 120, timeEstimate: "8 mins" },
    { title: "Tweet About E-Wealth", description: "Post a tweet about your experience with E-Wealth", category: "Social Tasks", reward: 110, timeEstimate: "2 mins" },
  ];

  for (const task of taskData) {
    await prisma.task.create({
      data: {
        title: task.title,
        description: task.description,
        instructions: `Complete the task and submit proof of completion.\n\n1. Open the task link\n2. Follow the instructions\n3. Take a screenshot as proof\n4. Click "Submit Completion"`,
        reward: task.reward,
        category: task.category,
        timeEstimate: task.timeEstimate,
        status: "ACTIVE",
        provider: providers[Math.floor(Math.random() * providers.length)],
      },
    });
  }

  // Sample transactions for demo users
  const txTypes = ["TASK_REWARD", "REFERRAL_BONUS", "DAILY_BONUS"] as const;
  const txDescriptions = {
    TASK_REWARD: "Completed survey task",
    REFERRAL_BONUS: "Referral commission earned",
    DAILY_BONUS: "Daily check-in reward",
  };

  for (const user of demoUsers.slice(0, 5)) {
    for (let i = 0; i < 5; i++) {
      const type = txTypes[Math.floor(Math.random() * txTypes.length)];
      const amount = Math.floor(Math.random() * 500) + 50;
      await prisma.transaction.create({
        data: {
          userId: user.id,
          type,
          amount,
          description: txDescriptions[type],
          createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000),
        },
      });
    }
  }

  // Sample withdrawals
  for (const user of demoUsers.slice(0, 3)) {
    await prisma.withdrawal.create({
      data: {
        userId: user.id,
        amount: Math.floor(Math.random() * 2000) + 500,
        bankName: "GTBank",
        bankCode: "058",
        accountNumber: "0123456789",
        accountName: user.name,
        status: ["PENDING", "APPROVED", "REJECTED"][Math.floor(Math.random() * 3)] as any,
        notes: Math.random() > 0.5 ? "Sample withdrawal" : null,
      },
    });
  }

  // Sample notifications
  for (const user of demoUsers.slice(0, 5)) {
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: "Welcome to E-Wealth!",
        message: "Start completing tasks to earn your first reward.",
        type: "INFO",
      },
    });
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: "Daily Reward Available",
        message: "Don't forget to claim your daily reward!",
        type: "REWARD",
        read: Math.random() > 0.5,
      },
    });
  }

  // Platform settings
  const settings = [
    { key: "minimum_withdrawal", value: "500" },
    { key: "referral_percentage", value: "10" },
    { key: "daily_reward_base", value: "50" },
    { key: "daily_reward_max", value: "250" },
  ];

  for (const setting of settings) {
    await prisma.platformSettings.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }

  console.log("Seed data created successfully!");

  // Referrals
  for (let i = 1; i < demoUsers.length; i++) {
    await prisma.referral.create({
      data: {
        referrerId: demoUsers[0].id,
        referredId: demoUsers[i].id,
        earnings: Math.floor(Math.random() * 500),
        status: "ACTIVE",
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
