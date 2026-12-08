/**
 * Vercel Serverless Function entrypoint for Career360 API.
 * Wraps the Express application without invoking app.listen().
 */
const path = require('path');

// Load local .env when invoked outside Vercel (Vercel injects process.env directly)
if (!process.env.VERCEL) {
  try {
    const dotenv = require(path.resolve(__dirname, '../backend/node_modules/dotenv'));
    dotenv.config({ path: path.resolve(__dirname, '../backend/.env') });
    dotenv.config({ path: path.resolve(__dirname, '../.env') });
  } catch {
    // Ignore if dotenv is unavailable outside backend
  }
}

const app = require('../backend/src/app');

module.exports = app;
