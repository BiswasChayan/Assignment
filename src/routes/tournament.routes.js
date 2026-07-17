const express = require('express');
const { createTournament } = require('../controllers/tournament.controller');
const { registerPlayer } = require('../controllers/registration.controller');
const { submitScore } = require('../controllers/score.controller');
const { getLeaderboard, getPlayerRank } = require('../controllers/leaderboard.controller');

const router = express.Router();

router.post('/', createTournament);
router.post('/:id/register', registerPlayer);
router.post('/:id/score', submitScore);
router.get('/:id/leaderboard', getLeaderboard);
router.get('/:id/player/:playerId', getPlayerRank);

module.exports = router;
