const mongoose = require('mongoose');

/**
 * AILog — persists every AI request + result to MongoDB.
 *
 * Fields:
 *   userId     - the authenticated user's ObjectId (optional for unauthenticated calls)
 *   action     - which AI feature was called
 *   provider   - which AI provider handled the request (gemini | claude | groq)
 *   input      - sanitized request payload (no secrets)
 *   output     - the AI response text or parsed JSON
 *   tokensUsed - tokens consumed by this single call
 *   durationMs - wall-clock time for the AI call in milliseconds
 *   status     - success | error
 *   errorMsg   - error message if status === 'error'
 */
const aiLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref:  'User',
      index: true,
      default: null,
    },
    action: {
      type:     String,
      required: true,
      enum:     ['summary', 'bullet-enhance', 'ats-check', 'job-match', 'cover-letter', 'optimize'],
      index:    true,
    },
    provider: {
      type:    String,
      default: 'gemini',
    },
    // Sanitized request data — trim large blobs to keep the doc small
    input: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    // Full AI result text / parsed object
    output: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    tokensUsed: {
      type:    Number,
      default: 0,
    },
    durationMs: {
      type:    Number,
      default: 0,
    },
    status: {
      type:    String,
      enum:    ['success', 'error'],
      default: 'success',
    },
    errorMsg: {
      type:    String,
      default: null,
    },
  },
  {
    timestamps: true,         // adds createdAt + updatedAt
    collection: 'ai_logs',   // explicit collection name
  }
);

// Compound index for fast per-user history queries
aiLogSchema.index({ userId: 1, createdAt: -1 });
// Index for admin analytics (queries by action type + date)
aiLogSchema.index({ action: 1, createdAt: -1 });

module.exports = mongoose.model('AILog', aiLogSchema);
