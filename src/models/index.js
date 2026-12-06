const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  passwordHash: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'teacher'), defaultValue: 'teacher' },
  approved: { type: DataTypes.BOOLEAN, defaultValue: false },
});

const Section = sequelize.define('Section', {
  slug: { type: DataTypes.STRING, allowNull: false, unique: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: '' },
  url: { type: DataTypes.TEXT, allowNull: false },
  sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
});

User.belongsToMany(Section, { through: 'UserSections' });
Section.belongsToMany(User, { through: 'UserSections' });

module.exports = { sequelize, User, Section };
