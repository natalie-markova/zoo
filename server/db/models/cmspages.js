'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class CmsPages extends Model {
    static associate() {}
  }

  CmsPages.init(
    {
      slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      content: {
        type: DataTypes.JSONB,
        allowNull: false,
        defaultValue: {},
      },
      is_published: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'CmsPages',
    }
  );

  return CmsPages;
};
