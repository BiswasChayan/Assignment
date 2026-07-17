const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Tournament extends Model {}

Tournament.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    maxPlayers: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 },
    },
  },
  {
    sequelize,
    modelName: 'Tournament',
    tableName: 'tournaments',
    timestamps: true,
  }
);

module.exports = Tournament;
