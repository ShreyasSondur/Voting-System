const express = require('express');
const { castVote, getVotes } = require('../controller/voteController');
const router = express.Router();

router.post('/', castVote);
router.get('/', getVotes);

module.exports = router;
