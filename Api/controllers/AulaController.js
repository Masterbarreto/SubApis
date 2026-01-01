const { Aula, UserActivity } = require('../models');
const analytics = require('../utils/analytics');

/**
 * @swagger
 * components:
 *   schemas:
 *     Aula:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         anoEscolar: { type: string }
 *         cursos: { type: array, items: { type: string } }
 *         turmas: { type: array, items: { type: string } }
 *         titulo: { type: string }
 *         materias: { type: string }
 *         DayAula: { type: string }
 *         Horario: { type: string }
 *         DesAula: { type: string }
 *         LinkAula: { type: array, items: { type: string } }
 *         concluida: { type: boolean }
 *         professor: { type: string }
 */

module.exports = {
  /**
   * @swagger
   * /aulas:
   *   get:
   *     summary: Lista todas as aulas
   *     tags: [Aulas]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: Lista de aulas
   */
  async index(req, res) {
    try {
      const aulas = await Aula.findAll({
        order: [['createdAt', 'DESC']]
      });
      return res.json(aulas);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao listar aulas' });
    }
  },

  /**
   * @swagger
   * /aulas/{id}:
   *   get:
   *     summary: Busca uma aula pelo ID
   *     tags: [Aulas]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Dados da aula
   */
  async show(req, res) {
    try {
      const aula = await Aula.findByPk(req.params.id);
      if (!aula) return res.status(404).json({ error: 'Aula não encontrada' });
      return res.json(aula);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao buscar aula' });
    }
  },

  /**
   * @swagger
   * /aulas:
   *   post:
   *     summary: Cria uma nova aula
   *     tags: [Aulas]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Aula'
   *     responses:
   *       201:
   *         description: Aula criada
   */
  async store(req, res) {
    try {
      // Mapear campos do front-end antigo para o novo modelo se necessário
      const data = {
        ...req.body,
        turma: req.body.turma || req.body.Turma,
        materias: req.body.materias || req.body.Materia
      };

      const aula = await Aula.create(data);

      // Registrar atividade
      await UserActivity.create({
        userId: req.userId,
        action: `Criou a aula: ${aula.titulo}`,
        timestamp: new Date()
      });

      analytics.track(req.userId, 'Class Created', {
        aulaId: aula.id,
        titulo: aula.titulo
      });

      return res.status(201).json(aula);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao criar aula: ' + err.message });
    }
  },

  /**
   * @swagger
   * /aulas/{id}:
   *   put:
   *     summary: Atualiza uma aula
   *     tags: [Aulas]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Aula'
   *     responses:
   *       200:
   *         description: Aula atualizada
   */
  async update(req, res) {
    try {
      const aula = await Aula.findByPk(req.params.id);
      if (!aula) return res.status(404).json({ error: 'Aula não encontrada' });

      await aula.update(req.body);

      await UserActivity.create({
        userId: req.userId,
        action: `Atualizou a aula: ${aula.titulo}`,
        timestamp: new Date()
      });

      analytics.track(req.userId, 'Class Updated', {
        aulaId: aula.id,
        titulo: aula.titulo
      });

      return res.json(aula);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao atualizar aula' });
    }
  },

  /**
   * @swagger
   * /aulas/{id}:
   *   delete:
   *     summary: Deleta uma aula
   *     tags: [Aulas]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Aula removida
   */
  async delete(req, res) {
    try {
      const aula = await Aula.findByPk(req.params.id);
      if (!aula) return res.status(404).json({ error: 'Aula não encontrada' });

      const titulo = aula.titulo;
      await aula.destroy();

      await UserActivity.create({
        userId: req.userId,
        action: `Removeu a aula: ${titulo}`,
        timestamp: new Date()
      });

      analytics.track(req.userId, 'Class Deleted', {
        aulaId: req.params.id,
        titulo: titulo
      });

      return res.json({ message: 'Aula removida com sucesso' });
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao deletar aula' });
    }
  },

  /**
   * @swagger
   * /aulas/{id}/concluir:
   *   patch:
   *     summary: Conclui uma turma específica de uma aula
   *     tags: [Aulas]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               turma: { type: string }
   *               professorConclusao: { type: string }
   *     responses:
   *       200:
   *         description: Status atualizado
   */
  async concluir(req, res) {
    const { turma, professorConclusao } = req.body;
    try {
      const aula = await Aula.findByPk(req.params.id);
      if (!aula) return res.status(404).json({ error: 'Aula não encontrada' });

      let turmasConcluidas = aula.turmasConcluidas || [];
      
      if (turma && !turmasConcluidas.includes(turma)) {
        turmasConcluidas.push(turma);
      }

      const todasConcluidas = aula.turmas.every(t => turmasConcluidas.includes(t));

      await aula.update({
        turmasConcluidas,
        concluida: todasConcluidas,
        professorConclusao: professorConclusao || req.userId,
        dataConclusao: new Date().toISOString()
      });

      analytics.track(req.userId, 'Class Completed', {
        aulaId: aula.id,
        turma: turma,
        totalmenteConcluida: todasConcluidas
      });

      return res.json(aula);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao concluir aula' });
    }
  },

  /**
   * @swagger
   * /aulas/pendentes:
   *   get:
   *     summary: Lista aulas pendentes
   *     tags: [Aulas]
   *     security: [{ bearerAuth: [] }]
   *     responses:
   *       200:
   *         description: Lista de aulas
   */
  async getAulasPendentes(req, res) {
    try {
      const aulas = await Aula.findAll({
        where: { concluida: false },
        order: [['createdAt', 'DESC']]
      });
      return res.json(aulas);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao buscar aulas pendentes' });
    }
  },

  /**
   * @swagger
   * /aulas/concluidas:
   *   get:
   *     summary: Lista aulas concluídas
   *     tags: [Aulas]
   *     security: [{ bearerAuth: [] }]
   *     responses:
   *       200:
   *         description: Lista de aulas
   */
  async getAulasConcluidas(req, res) {
    try {
      const aulas = await Aula.findAll({
        where: { concluida: true },
        order: [['createdAt', 'DESC']]
      });
      return res.json(aulas);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao buscar aulas concluídas' });
    }
  },

  /**
   * @swagger
   * /aulas/{id}/desconcluir:
   *   patch:
   *     summary: Desfaz a conclusão de uma aula ou turma
   *     tags: [Aulas]
   *     security: [{ bearerAuth: [] }]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               turma: { type: string }
   *     responses:
   *       200:
   *         description: Status atualizado
   */
  async desconcluir(req, res) {
    const { turma } = req.body;
    try {
      const aula = await Aula.findByPk(req.params.id);
      if (!aula) return res.status(404).json({ error: 'Aula não encontrada' });

      let turmasConcluidas = aula.turmasConcluidas || [];
      
      if (turma) {
        turmasConcluidas = turmasConcluidas.filter(t => t !== turma);
      } else {
        turmasConcluidas = [];
      }

      await aula.update({
        turmasConcluidas,
        concluida: false,
        dataConclusao: turmasConcluidas.length > 0 ? aula.dataConclusao : null
      });

      return res.json(aula);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao desconcluir aula' });
    }
  },
};
