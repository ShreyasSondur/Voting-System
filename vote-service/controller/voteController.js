const Vote = require('../models/voteModel');
const SHA256 = require('crypto-js/sha256');
const axios = require('axios');

const castVote = async (req, res) => {
    const { userId, electionId, candidateId } = req.body;
    
    try {
        const existingVote = await Vote.findOne({ userId, electionId });
        if (existingVote) {
            return res.status(400).json({ message: 'User has already voted in this election' });
        }

        const lastVote = await Vote.findOne().sort({ createdAt: -1 });
        const previousHash = lastVote ? lastVote.hash : '0';

        const dataToHash = userId + electionId + candidateId + previousHash + Date.now().toString();
        const hash = SHA256(dataToHash).toString();

        const vote = await Vote.create({ userId, electionId, candidateId, hash, previousHash });

        try {
            await axios.post(`${process.env.ELECTION_SERVICE_URL}/api/elections/increment-vote`, { candidateId });
        } catch (err) {
            console.error('Failed to notify election service', err.message);
        }

        try {
            await axios.post(`${process.env.NOTIFICATION_SERVICE_URL}/api/notifications`, { userId, message: 'Your vote has been cast successfully.' });
        } catch (err) {
            console.error('Failed to notify notification service', err.message);
        }

        res.status(201).json({ message: 'Vote cast securely', voteHash: hash });
    } catch (error) {
        if (error.code === 11000) {
           return res.status(400).json({ message: 'User has already voted in this election' }); 
        }
        res.status(500).json({ message: error.message });
    }
};

const getVotes = async (req, res) => {
    try {
        const votes = await Vote.find({});
        res.json(votes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { castVote, getVotes };
