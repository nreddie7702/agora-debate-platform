import { PrismaClient } from '@prisma/client';
import { INITIAL_DEBATES, INITIAL_ARGUMENTS } from '../src/lib/data';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create default user map from initial arguments to ensure foreign keys work
  const createdUsers = new Map<string, string>(); // userId -> string

  // We need the main current user 'u_me' too for testing
  const me = await prisma.user.upsert({
    where: { email: 'arjun@agora.com' },
    update: {},
    create: {
      id: 'u_me',
      name: 'Arjun K.',
      email: 'arjun@agora.com',
      bio: 'Lover of debates.',
      initials: 'AK',
      color: '#f4a261',
      points: 0,
      joinedDate: 'April 2026'
    }
  });

  // Collect unique users from arguments
  for (const debateId in INITIAL_ARGUMENTS) {
    const args = INITIAL_ARGUMENTS[debateId];
    for (const arg of args) {
      if (!createdUsers.has(arg.userId)) {
        await prisma.user.upsert({
          where: { id: arg.userId }, // not unique normally, but we cheat here or just create
          update: {},
          create: {
            id: arg.userId,
            name: arg.userName,
            email: `${arg.userId}@agora.com`,
            initials: arg.userInitials,
            color: arg.userColor,
            points: 1000,
            joinedDate: 'Jan 2026'
          }
        });
        createdUsers.set(arg.userId, arg.userId);
      }
    }
  }

  // Seed Debates
  for (const db of INITIAL_DEBATES) {
    const debate = await prisma.debate.upsert({
      where: { id: db.id },
      update: {},
      create: {
        id: db.id,
        title: db.title,
        summary: db.summary,
        category: db.category,
        status: db.status,
        featured: db.featured,
        forLabel: db.forLabel,
        againstLabel: db.againstLabel,
        votesFor: db.votesFor,
        votesAgainst: db.votesAgainst,
        secsRemaining: db.secsRemaining,
        viewers: db.viewers,
        createdAt: db.createdAt,
        hostName: db.host.name,
        hostInitials: db.host.initials,
        hostColor: db.host.color
      }
    });

    const args = INITIAL_ARGUMENTS[db.id] || [];
    for (const a of args) {
      await prisma.argument.upsert({
        where: { id: a.id },
        update: {},
        create: {
          id: a.id,
          text: a.text,
          side: a.side,
          likesCount: a.likes,
          time: a.time,
          strength: a.strength,
          replies: a.replies,
          debateId: debate.id,
          userId: a.userId
        }
      });
    }
  }

  console.log('Seeding complete.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
