'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Aulas', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      anoEscolar: {
        type: Sequelize.STRING,
        allowNull: false
      },
      cursos: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        defaultValue: []
      },
      turmas: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        defaultValue: []
      },
      titulo: {
        type: Sequelize.STRING,
        allowNull: false
      },
      materias: {
        type: Sequelize.STRING,
        allowNull: false
      },
      DayAula: {
        type: Sequelize.STRING,
        allowNull: false
      },
      Horario: {
        type: Sequelize.STRING,
        allowNull: false
      },
      DesAula: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      LinkAula: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        defaultValue: []
      },
      concluida: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      arquivos: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        defaultValue: []
      },
      arquivosIds: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        defaultValue: []
      },
      professor: {
        type: Sequelize.STRING,
        allowNull: false
      },
      turmasConcluidas: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        defaultValue: []
      },
      professorConclusao: {
        type: Sequelize.STRING,
        allowNull: true
      },
      dataConclusao: {
        type: Sequelize.STRING,
        allowNull: true
      },
      turma: {
        type: Sequelize.STRING,
        allowNull: true
      },
      curso: {
        type: Sequelize.STRING,
        allowNull: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Aulas');
  }
};
