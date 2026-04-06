const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Energy = sequelize.define("Energy", {
  deviceName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  consumptionUnits: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
});

module.exports = Energy;