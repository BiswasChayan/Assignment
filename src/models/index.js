const sequelize = require('../config/database');
const Player = require('./player.model');
const Tournament = require('./tournament.model');
const Registration = require('./registration.model');
const Score = require('./score.model');

// A Tournament has many Registrations; a Registration belongs to a Tournament
Tournament.hasMany(Registration, { foreignKey: 'tournamentId', onDelete: 'CASCADE' });
Registration.belongsTo(Tournament, { foreignKey: 'tournamentId' });

// A Player has many Registrations; a Registration belongs to a Player
Player.hasMany(Registration, { foreignKey: 'playerId', onDelete: 'CASCADE' });
Registration.belongsTo(Player, { foreignKey: 'playerId' });

// A Tournament has many Scores; a Score belongs to a Tournament
Tournament.hasMany(Score, { foreignKey: 'tournamentId', onDelete: 'CASCADE' });
Score.belongsTo(Tournament, { foreignKey: 'tournamentId' });

// A Player has many Scores; a Score belongs to a Player
Player.hasMany(Score, { foreignKey: 'playerId', onDelete: 'CASCADE' });
Score.belongsTo(Player, { foreignKey: 'playerId' });

module.exports = {
  sequelize,
  Player,
  Tournament,
  Registration,
  Score,
};
