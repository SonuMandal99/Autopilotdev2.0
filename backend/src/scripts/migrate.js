/* eslint-disable no-console */
/**
 * Placeholder migrate script.
 * With MongoDB + Mongoose, migrations are optional; this script simply verifies connectivity.
 *
 * Usage:
 *   npm run migrate
 */
require('dotenv').config();
const mongoose = require('mongoose');
const config = require('../config/appConfig');

async function main() {
  await mongoose.connect(config.database.uri, config.database.options);
  console.log('✅ Connected to MongoDB. No migrations to run.');
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

