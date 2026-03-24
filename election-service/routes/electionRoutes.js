const express = require('express');
const { createElection, getElections, addCandidate, getCandidates, removeCandidate, incrementVote } = require('../controller/electionController');
const router = express.Router();

router.post('/', createElection);
router.get('/', getElections);
router.post('/:electionId/candidates', addCandidate);
router.get('/:electionId/candidates', getCandidates);
router.delete('/:electionId/candidates/:candidateId', removeCandidate);

// Internal route called by Vote Service
router.post('/increment-vote', incrementVote);

module.exports = router;
