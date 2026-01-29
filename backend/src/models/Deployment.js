// Wrapper to keep existing `require('../models/Deployment')` imports working.
// The actual Mongoose models live in `backend/models/*`.
module.exports = require('../../models/Deployment');

