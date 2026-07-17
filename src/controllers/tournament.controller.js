const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { Tournament } = require('../models');

// POST /tournaments
const createTournament = asyncHandler(async (req, res) => {
  const { name, maxPlayers } = req.body;

  if (!name || typeof name !== 'string' || !name.trim()) {
    throw new ApiError(400, 'name is required');
  }

  const maxPlayersNum = Number(maxPlayers);
  if (!Number.isInteger(maxPlayersNum) || maxPlayersNum <= 0) {
    throw new ApiError(400, 'maxPlayers must be a positive integer');
  }

  const tournament = await Tournament.create({ name: name.trim(), maxPlayers: maxPlayersNum });

  res.status(201).json({ success: true, data: tournament });
});

module.exports = { createTournament };
