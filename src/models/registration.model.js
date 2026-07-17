const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Registration extends Model {}

Registration.init(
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
  },
  {
    sequelize,
    modelName: 'Registration',
    tableName: 'registrations',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['tournamentId', 'playerId'],
      },
    ],
  }
);

module.exports = Registration;
