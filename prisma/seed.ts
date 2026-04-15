import { PrismaClient } from '@prisma/client';
import { SAMPLE_TRANSACTIONS, SAMPLE_GOALS, SAMPLE_INSIGHTS } from '../lib/sample-data';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo user
  const user = await prisma.user.upsert({
    where: { email: 'demo@munimji.app' },
    update: {},
    create: {
      id: 'demo',
      name: 'Rahul Sharma',
      email: 'demo@munimji.app',
      currency: 'INR',
      monthlySalary: 85000,
    },
  });

  console.log(`✅ User: ${user.name}`);

  // Seed transactions
  for (const tx of SAMPLE_TRANSACTIONS) {
    await prisma.transaction.upsert({
      where: { id: tx.id },
      update: {},
      create: {
        id: tx.id,
        userId: 'demo',
        amount: tx.amount,
        type: tx.type as any,
        category: tx.category as any,
        description: tx.description,
        merchant: tx.merchant,
        date: new Date(tx.date),
        isImpulse: tx.isImpulse || false,
        tags: tx.tags || [],
      },
    });
  }
  console.log(`✅ Transactions: ${SAMPLE_TRANSACTIONS.length} seeded`);

  // Seed goals
  for (const goal of SAMPLE_GOALS) {
    await prisma.goal.upsert({
      where: { id: goal.id },
      update: {},
      create: {
        id: goal.id,
        userId: 'demo',
        title: goal.title,
        description: goal.description,
        targetAmount: goal.targetAmount,
        currentAmount: goal.currentAmount,
        deadline: goal.deadline ? new Date(goal.deadline) : null,
        status: goal.status as any,
        emoji: goal.emoji,
      },
    });
  }
  console.log(`✅ Goals: ${SAMPLE_GOALS.length} seeded`);

  // Seed insights
  for (const insight of SAMPLE_INSIGHTS) {
    await prisma.insight.upsert({
      where: { id: insight.id },
      update: {},
      create: {
        id: insight.id,
        userId: 'demo',
        type: insight.type as any,
        title: insight.title,
        body: insight.body,
        month: insight.month,
      },
    });
  }
  console.log(`✅ Insights: ${SAMPLE_INSIGHTS.length} seeded`);

  console.log('🚀 Database seeded successfully!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
