// Wrapper to keep existing `require('../models/User')` imports working.
// The actual Mongoose models live in `backend/models/*`.
module.exports = require('../../models/User');

