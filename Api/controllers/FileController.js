const { ClassFile } = require('../models');

module.exports = {
  /**
   * @swagger
   * /aulas/{classId}/files:
   *   post:
   *     summary: Faz upload de um arquivo para uma aula
   *     tags: [Files]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: classId
   *         required: true
   *         schema: { type: integer }
   *     requestBody:
   *       content:
   *         multipart/form-data:
   *           schema:
   *             type: object
   *             properties:
   *               file:
   *                 type: string
   *                 format: binary
   *     responses:
   *       201:
   *         description: Arquivo enviado
   */
  async upload(req, res) {
    try {
      const { classId } = req.params;
      const { originalname, mimetype, buffer } = req.file;

      const file = await ClassFile.create({
        classId,
        name: originalname,
        mimetype,
        data: buffer
      });

      return res.status(201).json({ id: file.id, name: file.name });
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao fazer upload: ' + err.message });
    }
  },

  /**
   * @swagger
   * /files/{id}:
   *   get:
   *     summary: Baixa um arquivo
   *     tags: [Files]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Arquivo retornado
   */
  async download(req, res) {
    try {
      const file = await ClassFile.findByPk(req.params.id);

      if (!file) {
        return res.status(404).json({ error: 'Arquivo não encontrado' });
      }

      res.setHeader('Content-Type', file.mimetype);
      res.setHeader('Content-Disposition', `attachment; filename=${file.name}`);
      return res.send(file.data);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao baixar arquivo' });
    }
  },

  /**
   * @swagger
   * /aulas/{classId}/files:
   *   get:
   *     summary: Lista arquivos de uma aula
   *     tags: [Files]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: classId
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200:
   *         description: Lista de arquivos
   */
  async listByClass(req, res) {
    try {
      const files = await ClassFile.findAll({
        where: { classId: req.params.classId },
        attributes: ['id', 'name', 'mimetype', 'createdAt']
      });
      return res.json(files);
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao listar arquivos' });
    }
  }
};
