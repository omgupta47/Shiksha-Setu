const app = require('../backend/server.js');
const db = require('../backend/services/db.js');
module.exports = async (req,res) => {
  try { await db.initialize(); }
  catch (e) { console.error('Database setup failed',e.code);return res.status(503).json({error:'Database unavailable'}); }
  return app(req,res);
};
