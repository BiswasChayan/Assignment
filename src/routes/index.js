const express = require('express');
const playerRoutes = require('./player.routes');
const tournamentRoutes = require('./tournament.routes');

const router = express.Router();

router.use('/players', playerRoutes);
router.use('/tournaments', tournamentRoutes);

module.exports = router;
