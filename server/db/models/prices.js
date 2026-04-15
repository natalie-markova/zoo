'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Prices extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate() {
  
    }
  }
  Prices.init({
    type: DataTypes.STRING,
    adult_price: DataTypes.DECIMAL,
    child_price: DataTypes.DECIMAL,
    is_weekend: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'Prices',
  });
  return Prices;
};