const express = require('express');
const { createPlayer } = require('../controllers/player.controller');

const router = express.Router();

router.post('/', createPlayer);

module.exports = router;
