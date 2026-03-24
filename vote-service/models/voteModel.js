const mongoose = require('mongoose');

const voteSchema = mongoose.Schema({
    userId: { type: String, required: true },
    electionId: { type: String, required: true },
    candidateId: { type: String, required: true },
    hash: { type: String, required: true },
    previousHash: { type: String, required: true }
}, { timestamps: true });

voteSchema.index({ userId: 1, electionId: 1 }, { unique: true });

module.exports = mongoose.model('Vote', voteSchema);
