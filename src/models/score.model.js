const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Score extends Model {}

Score.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    tournamentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    playerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    score: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 },
    },
  },
  {
    sequelize,
    modelName: 'Score',
    tableName: 'scores',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['tournamentId', 'playerId'],
      },
    ],
  }
);

module.exports = Score;
