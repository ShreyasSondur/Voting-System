const mongoose = require('mongoose');

const electionSchema = mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    isActive: { type: Boolean, default: true },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Election', electionSchema);
