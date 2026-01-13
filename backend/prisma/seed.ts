import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create Roles (implicitly created by UserRole enum)

  // Create Users
  const password = await bcrypt.hash('Password1!', 10); // Common password for seeding

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'System Administrator User',
      passwordHash: password,
      address: '123 Admin Street, Adminville',
      role: UserRole.SYSTEM_ADMIN,
    },
  });
  console.log(`Created admin user with id: ${adminUser.id}`);

  const storeOwnerUser = await prisma.user.upsert({
    where: { email: 'owner@example.com' },
    update: {},
    create: {
      email: 'owner@example.com',
      name: 'Store Owner User Name Longer',
      passwordHash: password,
      address: '456 Owner Road, Ownerton',
      role: UserRole.STORE_OWNER,
    },
  });
  console.log(`Created store owner user with id: ${storeOwnerUser.id}`);

  const normalUser = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'Normal User Account Longer',
      passwordHash: password,
      address: '789 User Lane, Userton',
      role: UserRole.NORMAL_USER,
    },
  });
  console.log(`Created normal user with id: ${normalUser.id}`);

  // Add new users here
  const additionalUsersData = [
    {
      name: 'Nakshatra Koustubh Ghorpade',
      email: 'nakshatra.ghorpade@gmail.com',
      address: 'Karve Nagar, Near Cummins College, Pune, Maharashtra',
      role: UserRole.NORMAL_USER,
    },
    {
      name: 'Aditi Mahesh Zende',
      email: 'aditi.zende@gmail.com',
      address: 'Bibwewadi, Pune, Maharashtra',
      role: UserRole.NORMAL_USER,
    },
    {
      name: 'Rohit Niranjan Andani',
      email: 'rohit.andani@gmail.com',
      address: 'Navrangpura, Ahmedabad, Gujarat',
      role: UserRole.NORMAL_USER,
    },
    {
      name: 'Sahil Krushnat Patil',
      email: 'sahil.patil@gmail.com',
      address: 'Ravet, Pimpri-Chinchwad, Maharashtra',
      role: UserRole.NORMAL_USER,
    },
    {
      name: 'Prajwal Mansing Yadav',
      email: 'prajwal.yadav@gmail.com',
      address: 'Yelahanka New Town, Bengaluru, Karnataka',
      role: UserRole.NORMAL_USER,
    },
  ];

  for (const userData of additionalUsersData) {
    const newUser = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        ...userData,
        passwordHash: password, // Use the common hashed password
      },
    });
    console.log(`Created additional user: ${newUser.name} with id: ${newUser.id}`);
  }

  // Create Stores
  const newStoresData = [
    {
      name: 'Odysseus Cotton House',
      email: 'contact@odysseuscotton.com',
      address: 'Shop No 12, Linking Road, Bandra West, Mumbai, Maharashtra',
    },
    {
      name: 'Mohapatra Textiles',
      email: 'support@mohapatratextiles.in',
      address: '34 Connaught Place, New Delhi, Delhi',
    },
    {
      name: 'GreenBasket Organic Store',
      email: 'hello@greenbasket.in',
      address: 'Baner Road, Pune, Maharashtra',
    },
    {
      name: 'UrbanMart Grocery',
      email: 'urbanmart@gmail.com',
      address: 'Viman Nagar, Pune, Maharashtra',
    },
    {
      name: 'DailyNeeds Super Store',
      email: 'dailyneeds@gmail.com',
      address: 'Rajarampuri 5th Lane, Kolhapur, Maharashtra',
    },
    {
      name: 'The Cozy Cafe',
      email: 'store1@example.com',
      address: '1 Main Street, Cityville',
    },
    {
      name: 'Tech Gadget Hub',
      email: 'store2@example.com',
      address: '2 Tech Avenue, Gadgettown',
    },
  ];

  for (const storeData of newStoresData) {
    const newStore = await prisma.store.upsert({
      where: { email: storeData.email },
      update: {},
      create: {
        ...storeData,
        ownerId: storeOwnerUser.id,
      },
    });
    console.log(`Created store: ${newStore.name}`);
  }

  // Create Ratings
  let odysseyStore;
  let mohapatraStore;

  // Find the stores that were just created/upserted, if needed for ratings
  // The store variable in the loop is local, so we need to find them again
  odysseyStore = await prisma.store.findUnique({ where: { email: 'contact@odysseuscotton.com' } });
  mohapatraStore = await prisma.store.findUnique({ where: { email: 'support@mohapatratextiles.in' } });


  // Ensure normalUser, odysseyStore, and mohapatraStore are not null before using
  if (normalUser && odysseyStore && mohapatraStore) {
    await prisma.rating.upsert({
      where: { userId_storeId: { userId: normalUser.id, storeId: odysseyStore.id } },
      update: { rating: 4 },
      create: {
        userId: normalUser.id,
        storeId: odysseyStore.id,
        rating: 4,
      },
    });
    console.log(`Normal user rated ${odysseyStore.name}`);

    await prisma.rating.upsert({
      where: { userId_storeId: { userId: normalUser.id, storeId: mohapatraStore.id } },
      update: { rating: 5 },
      create: {
        userId: normalUser.id,
        storeId: mohapatraStore.id,
        rating: 5,
      },
    });
    console.log(`Normal user rated ${mohapatraStore.name}`);
  }

  console.log('Seeding finished.');
}

main()
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
