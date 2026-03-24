const mongoose = require('mongoose');

const candidateSchema = mongoose.Schema({
    electionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Election', required: true },
    name: { type: String, required: true },
    party: { type: String },
    votesCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Candidate', candidateSchema);
