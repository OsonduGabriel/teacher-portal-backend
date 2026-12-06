require('dotenv').config();
const { Sequelize } = require('sequelize');

const url = process.env.DATABASE_URL || '';
const isLocal = /localhost|127\.0\.0\.1/.test(url);

module.exports = new Sequelize(url, {
  dialect: 'postgres',
  logging: false,
  // Supabase (and most hosted Postgres) requires SSL
  dialectOptions: isLocal ? {} : { ssl: { require: true, rejectUnauthorized: false } },
});
