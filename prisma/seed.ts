import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: './.env' });

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Memulai proses seeding ke Neon...');

  await prisma.rolePermission.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.role.deleteMany({});
  await prisma.permission.deleteMany({});

  const adminRole = await prisma.role.create({ data: { name: 'admin' } }); // id: 1
  const editorRole = await prisma.role.create({ data: { name: 'editor' } }); // id: 2
  const viewerRole = await prisma.role.create({ data: { name: 'viewer' } }); // id: 3

  const pView = await prisma.permission.create({ data: { name: 'user:view', resource: 'users', action: 'view' } });
  const pCreate = await prisma.permission.create({ data: { name: 'user:create', resource: 'users', action: 'create' } });
  const pEdit = await prisma.permission.create({ data: { name: 'user:edit', resource: 'users', action: 'edit' } });
  const pDelete = await prisma.permission.create({ data: { name: 'user:delete', resource: 'users', action: 'delete' } });

  await prisma.rolePermission.createMany({
    data: [
      { roleId: adminRole.id, permissionId: pView.id },
      { roleId: adminRole.id, permissionId: pCreate.id },
      { roleId: adminRole.id, permissionId: pEdit.id },
      { roleId: adminRole.id, permissionId: pDelete.id },
    ]
  });

  await prisma.rolePermission.createMany({
    data: [
      { roleId: editorRole.id, permissionId: pView.id },
      { roleId: editorRole.id, permissionId: pCreate.id },
    ]
  });

  await prisma.rolePermission.create({
    data: { roleId: viewerRole.id, permissionId: pView.id }
  });

  await prisma.user.create({
    data: {
      username: 'admin_ganteng',
      password: 'password123', 
      roleId: adminRole.id
    }
  });

  console.log('Seeding Berhasil! Semua data awal sudah masuk ke cloud Neon.');
}

main()
  .catch((e) => {
    console.error('Seeding gagal:', e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });