require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Section } = require('./models');

const SECTIONS = [
  {
    slug: 'general',
    title: 'General Subjects',
    description: 'Marks for general subjects: English, French, Mathematics, and the rest of the common core.',
    url: 'https://docs.google.com/spreadsheets/d/10VG_S6cywjwoK5gUV5RTTAq7V8h8TG5fImfYRoPoRWI/edit',
    sortOrder: 1,
  },
  {
    slug: 'science',
    title: 'Science Subjects',
    description: 'Marks for Biology, Chemistry, Physics, Computer Science, Food Science and related subjects.',
    url: 'https://docs.google.com/spreadsheets/d/1cR8kDJlAhn3lskybbjElgt_wEr-E9wE5clqGfF7fJKw/edit',
    sortOrder: 2,
  },
  {
    slug: 'arts',
    title: 'Arts Subjects',
    description: 'Marks for Literature, History, Geography, Economics, Commerce and other arts subjects.',
    url: 'https://docs.google.com/spreadsheets/d/1tcRw__DULp8VZqXX0zqUcGSzPl2aZYY3akf0omJPEv4/edit',
    sortOrder: 3,
  },
  {
    slug: 'commercial',
    title: 'Commercial Subjects',
    description: 'Marks for Accounting, Business Mathematics, Entrepreneurship and other commercial subjects.',
    url: 'https://docs.google.com/spreadsheets/d/1g97QJA5aoEtuzM3yHCcByBQ1pA1o6NT4t11lqFTz80w/edit',
    sortOrder: 4,
  },
  {
    slug: 'technical',
    title: 'Technical Subjects',
    description: 'Marks for technical and vocational subjects.',
    url: 'https://docs.google.com/spreadsheets/d/14UngUFfNNsJZ5nhIIk7KVNkGmunWkfEprR9c0XkhKM4/edit',
    sortOrder: 5,
  },
];

(async () => {
  try {
    await sequelize.sync();

    for (const s of SECTIONS) {
      // Only create if missing, so edits made in the admin page are never overwritten
      await Section.findOrCreate({ where: { slug: s.slug }, defaults: s });
    }

    const email = (process.env.ADMIN_EMAIL || '').toLowerCase();
    if (email && process.env.ADMIN_PASSWORD) {
      const existing = await User.findOne({ where: { email } });
      if (!existing) {
        await User.create({
          name: process.env.ADMIN_NAME || 'Admin',
          email,
          passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
          role: 'admin',
          approved: true,
        });
        console.log('Admin created:', email);
      } else {
        console.log('Admin already exists:', email);
      }
    }
    console.log('Seed complete');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
