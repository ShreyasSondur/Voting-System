const Election = require('../models/electionModel');
const Candidate = require('../models/candidateModel');

const createElection = async (req, res) => {
    const { title, description, endDate } = req.body;
    try {
        const election = await Election.create({ title, description, endDate });
        res.status(201).json(election);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getElections = async (req, res) => {
    try {
        const elections = await Election.find({});
        res.json(elections);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addCandidate = async (req, res) => {
    const { electionId } = req.params;
    const { name, party } = req.body;
    try {
        const candidate = await Candidate.create({ electionId, name, party });
        res.status(201).json(candidate);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getCandidates = async (req, res) => {
    const { electionId } = req.params;
    try {
        const candidates = await Candidate.find({ electionId });
        res.json(candidates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const removeCandidate = async (req, res) => {
    const { candidateId } = req.params;
    try {
        await Candidate.findByIdAndDelete(candidateId);
        res.json({ message: 'Candidate removed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const incrementVote = async (req, res) => {
    const { candidateId } = req.body;
    try {
        const candidate = await Candidate.findById(candidateId);
        if (!candidate) return res.status(404).json({ message: 'Candidate not found' });
        
        candidate.votesCount += 1;
        await candidate.save();
        res.json({ message: 'Vote incremented successfully', candidate });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createElection, getElections, addCandidate, getCandidates, removeCandidate, incrementVote };
