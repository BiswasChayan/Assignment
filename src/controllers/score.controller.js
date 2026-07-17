const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { Tournament, Player, Registration, Score } = require('../models');

// POST /tournaments/:id/score
const submitScore = asyncHandler(async (req, res) => {
  const tournamentId = Number(req.params.id);
  const { playerId, score } = req.body;

  if (!playerId) {
    throw new ApiError(400, 'playerId is required');
  }

  const scoreNum = Number(score);
  if (score === undefined || score === null || !Number.isFinite(scoreNum) || scoreNum < 0) {
    throw new ApiError(400, 'score must be a number >= 0');
  }

  const tournament = await Tournament.findByPk(tournamentId);
  if (!tournament) {
    throw new ApiError(404, 'Tournament not found');
  }

  const player = await Player.findByPk(playerId);
  if (!player) {
    throw new ApiError(404, 'Player not found');
  }

  const registration = await Registration.findOne({ where: { tournamentId, playerId } });
  if (!registration) {
    throw new ApiError(400, 'Player is not registered for this tournament');
  }

  // Re-submission updates the previous score rather than creating a duplicate row.
  const [scoreRecord, created] = await Score.findOrCreate({
    where: { tournamentId, playerId },
    defaults: { score: scoreNum },
  });

  if (!created) {
    scoreRecord.score = scoreNum;
    await scoreRecord.save();
  }

  res.status(created ? 201 : 200).json({ success: true, data: scoreRecord });
});

module.exports = { submitScore };
