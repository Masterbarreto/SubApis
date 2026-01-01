const { Aula, sequelize } = require('../models');
const { Op } = require('sequelize');

/**
 * @swagger
 * tags:
 *   name: Relatórios
 *   description: Endpoints para geração de estatísticas e gráficos
 */

module.exports = {
  /**
   * @swagger
   * /relatorios/semanal:
   *   get:
   *     summary: Relatório de aulas da última semana
   *     tags: [Relatórios]
   *     security: [{ bearerAuth: [] }]
   *     responses:
   *       200:
   *         description: Estatísticas semanais
   */
  async getRelatorioSemanal(req, res) {
    try {
      const today = new Date();
      const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

      const totalAulas = await Aula.count({
        where: {
          createdAt: {
            [Op.gte]: lastWeek
          }
        }
      });

      const concluidas = await Aula.count({
        where: {
          concluida: true,
          createdAt: {
            [Op.gte]: lastWeek
          }
        }
      });

      return res.json({ totalAulas, concluidas, pendentes: totalAulas - concluidas });
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao gerar relatório semanal' });
    }
  },

  /**
   * @swagger
   * /relatorios/materias:
   *   get:
   *     summary: Ranking de matérias com mais substituições
   *     tags: [Relatórios]
   *     security: [{ bearerAuth: [] }]
   *     responses:
   *       200:
   *         description: Lista de matérias e totais
   */
  async getMateriasMaisSubstituicoes(req, res) {
    try {
      const materias = await Aula.findAll({
        attributes: [
          'materias',
          [sequelize.fn('COUNT', sequelize.col('materias')), 'total']
        ],
        group: ['materias'],
        order: [[sequelize.literal('total'), 'DESC']],
        limit: 10
      });

      return res.json(materias);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao buscar matérias' });
    }
  },

  /**
   * @swagger
   * /relatorios/total-concluidas:
   *   get:
   *     summary: Total geral de aulas concluídas
   *     tags: [Relatórios]
   *     security: [{ bearerAuth: [] }]
   *     responses:
   *       200:
   *         description: Contador total
   */
  async getTotalAulasConcluidas(req, res) {
    try {
      const totalConcluidas = await Aula.count({ where: { concluida: true } });
      return res.json({ totalConcluidas });
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao buscar total de concluídas' });
    }
  },

  /**
   * @swagger
   * /relatorios/por-mes:
   *   get:
   *     summary: Quantidade de aulas agrupadas por mês
   *     tags: [Relatórios]
   *     security: [{ bearerAuth: [] }]
   *     responses:
   *       200:
   *         description: Dados para gráfico mensal
   */
  async getAulasPorMes(req, res) {
    try {
      const aulasPorMes = await Aula.findAll({
        attributes: [
          [sequelize.fn('date_trunc', 'month', sequelize.col('createdAt')), 'mes'],
          [sequelize.fn('COUNT', sequelize.col('id')), 'total']
        ],
        group: [sequelize.literal('mes')],
        order: [[sequelize.literal('mes'), 'ASC']]
      });

      return res.json(aulasPorMes);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao buscar aulas por mês' });
    }
  }
};
