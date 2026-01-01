const { UserActivity, User } = require('../models');

/**
 * @swagger
 * tags:
 *   name: Atividades
 *   description: Registro de ações dos usuários
 */

module.exports = {
  /**
   * @swagger
   * /activities:
   *   post:
   *     summary: Registra uma nova atividade manual
   *     tags: [Atividades]
   *     security: [{ bearerAuth: [] }]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               action: { type: string }
   *     responses:
   *       201:
   *         description: Atividade registrada
   */
  async store(req, res) {
    const { action } = req.body;
    const userId = req.userId;

    try {
      const activity = await UserActivity.create({
        userId,
        action,
        timestamp: new Date()
      });

      return res.status(201).json(activity);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao registrar atividade' });
    }
  },

  /**
   * @swagger
   * /activities/{userId}:
   *   get:
   *     summary: Busca o histórico de atividades de um usuário
   *     tags: [Atividades]
   *     security: [{ bearerAuth: [] }]
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Lista de atividades
   */
  async index(req, res) {
    const { userId } = req.params;

    try {
      const activities = await UserActivity.findAll({
        where: { userId },
        include: [{ model: User, attributes: ['name', 'email'] }],
        order: [['timestamp', 'DESC']]
      });

      return res.json(activities);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao buscar atividades' });
    }
  }
};
