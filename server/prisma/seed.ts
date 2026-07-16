import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/client';
console.log(process.env.DATABASE_URL);

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const PERMISSIONS = [
  { resource: 'company', actions: ['read', 'update'] },
  { resource: 'branch', actions: ['create', 'read', 'update', 'delete'] },
  { resource: 'department', actions: ['create', 'read', 'update', 'delete'] },
  { resource: 'employee', actions: ['create', 'read', 'update', 'delete'] },
  { resource: 'attendance', actions: ['read', 'create', 'update'] },
  { resource: 'user', actions: ['create', 'read', 'update', 'delete'] },
];
const permissionsData = PERMISSIONS.flatMap(({ resource, actions }) =>
  actions.map((action) => ({
    name: `${resource}.${action}`,
    description: `${action} ${resource}`,
  })),
);
async function main() {
  await prisma.permission.createMany({
    data: permissionsData,
    skipDuplicates: true,
  });
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
