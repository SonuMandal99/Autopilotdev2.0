/* eslint-disable no-console */
/**
 * Minimal seed script.
 * Creates a demo admin user (optional) so you can generate real JWTs later.
 *
 * Usage:
 *   npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const config = require('../config/appConfig');
const User = require('../models/User');

async function main() {
  await mongoose.connect(config.database.uri, config.database.options);

  const email = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
  const username = process.env.SEED_ADMIN_USERNAME || 'admin';
  const password = process.env.SEED_ADMIN_PASSWORD || 'admin12345';

  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    console.log('Seed: admin user already exists:', existing.email);
    return;
  }

  const user = new User({
    email,
    username,
    password,
    role: 'admin',
    isActive: true,
  });
  await user.save();
  console.log('Seed: created admin user:', user.email);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

