const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { Tournament, Player, Registration } = require('../models');

// POST /tournaments/:id/register
const registerPlayer = asyncHandler(async (req, res) => {
  const tournamentId = Number(req.params.id);
  const { playerId } = req.body;

  if (!playerId) {
    throw new ApiError(400, 'playerId is required');
  }

  const tournament = await Tournament.findByPk(tournamentId);
  if (!tournament) {
    throw new ApiError(404, 'Tournament not found');
  }

  const player = await Player.findByPk(playerId);
  if (!player) {
    throw new ApiError(404, 'Player not found');
  }

  const existingRegistration = await Registration.findOne({
    where: { tournamentId, playerId },
  });
  if (existingRegistration) {
    throw new ApiError(409, 'Player is already registered for this tournament');
  }

  const currentCount = await Registration.count({ where: { tournamentId } });
  if (currentCount >= tournament.maxPlayers) {
    throw new ApiError(409, 'Tournament is full');
  }

  const registration = await Registration.create({ tournamentId, playerId });

  res.status(201).json({ success: true, data: registration });
});

module.exports = { registerPlayer };
