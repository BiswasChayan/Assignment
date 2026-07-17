const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { Tournament, Player, Registration, Score } = require('../models');
const { computeRankings } = require('../utils/ranking');

// Builds the ranked leaderboard for a tournament. Every registered player
// appears, even if they haven't submitted a score yet (treated as 0),
// since registration and score submission are separate steps.
const buildLeaderboardEntries = async (tournamentId) => {
  const registrations = await Registration.findAll({
    where: { tournamentId },
    include: [{ model: Player, attributes: ['id', 'name', 'country'] }],
  });

  const scores = await Score.findAll({ where: { tournamentId } });
  const scoreByPlayerId = new Map(scores.map((s) => [s.playerId, s.score]));

  const entries = registrations.map((r) => ({
    playerId: r.playerId,
    name: r.Player.name,
    country: r.Player.country,
    score: scoreByPlayerId.get(r.playerId) ?? 0,
  }));

  return computeRankings(entries);
};

// GET /tournaments/:id/leaderboard
const getLeaderboard = asyncHandler(async (req, res) => {
  const tournamentId = Number(req.params.id);

  const tournament = await Tournament.findByPk(tournamentId);
  if (!tournament) {
    throw new ApiError(404, 'Tournament not found');
  }

  const leaderboard = await buildLeaderboardEntries(tournamentId);

  res.status(200).json({ success: true, data: leaderboard });
});

// GET /tournaments/:id/player/:playerId
const getPlayerRank = asyncHandler(async (req, res) => {
  const tournamentId = Number(req.params.id);
  const playerId = Number(req.params.playerId);

  const tournament = await Tournament.findByPk(tournamentId);
  if (!tournament) {
    throw new ApiError(404, 'Tournament not found');
  }

  const player = await Player.findByPk(playerId);
  if (!player) {
    throw new ApiError(404, 'Player not found');
  }

  const leaderboard = await buildLeaderboardEntries(tournamentId);
  const entry = leaderboard.find((e) => e.playerId === playerId);

  if (!entry) {
    throw new ApiError(404, 'Player is not registered for this tournament');
  }

  res.status(200).json({ success: true, data: entry });
});

module.exports = { getLeaderboard, getPlayerRank, buildLeaderboardEntries };
