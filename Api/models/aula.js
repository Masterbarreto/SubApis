'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Aula extends Model {
    static associate(models) {
      Aula.hasMany(models.ClassFile, { foreignKey: 'classId' });
    }
  }
  Aula.init({
    anoEscolar: {
      type: DataTypes.STRING,
      allowNull: false
    },
    cursos: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    turmas: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false
    },
    materias: {
      type: DataTypes.STRING,
      allowNull: false
    },
    DayAula: {
      type: DataTypes.STRING,
      allowNull: false
    },
    Horario: {
      type: DataTypes.STRING,
      allowNull: false
    },
    DesAula: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    LinkAula: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    concluida: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    arquivos: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    arquivosIds: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    professor: {
      type: DataTypes.STRING,
      allowNull: false
    },
    turmasConcluidas: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    professorConclusao: {
      type: DataTypes.STRING,
      allowNull: true
    },
    dataConclusao: {
      type: DataTypes.STRING,
      allowNull: true
    },
    turma: {
      type: DataTypes.STRING,
      allowNull: true
    },
    curso: {
      type: DataTypes.STRING,
      allowNull: true
    },
    // Campos virtuais para compatibilidade com o Front-end antigo
    _id: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.id;
      }
    },
    Turma: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.turma;
      }
    },
    Materia: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.materias;
      }
    }
  }, {
    sequelize,
    modelName: 'Aula',
    tableName: 'Aulas'
  });
  return Aula;
};
