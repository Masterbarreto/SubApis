'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ClassFile extends Model {
    static associate(models) {
      ClassFile.belongsTo(models.Aula, { foreignKey: 'classId' });
    }
  }
  ClassFile.init({
    classId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    mimetype: {
      type: DataTypes.STRING,
      allowNull: false
    },
    data: {
      type: DataTypes.BLOB('long'),
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'ClassFile',
  });
  return ClassFile;
};
