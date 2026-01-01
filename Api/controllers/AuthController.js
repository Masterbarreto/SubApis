const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const analytics = require('../utils/analytics');
require('dotenv').config();

function generateToken(params = {}) {
  return jwt.sign(params, process.env.JWT_SECRET, {
    expiresIn: 86400, // 1 dia
  });
}

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         cargo:
 *           type: string
 *         isVerified:
 *           type: boolean
 *         validationCode:
 *           type: string
 */

module.exports = {
  /**
   * @swagger
   * /register:
   *   post:
   *     summary: Registra um novo usuário
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/User'
   *     responses:
   *       201:
   *         description: Usuário criado com sucesso
   */
  async register(req, res) {
    const { email, password, name, cargo } = req.body;

    try {
      if (await User.findOne({ where: { email } })) {
        return res.status(400).json({ error: 'Usuário já existe' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      
      // Gerar código de validação simples (como no original)
      const validationCode = Math.floor(100000 + Math.random() * 900000).toString();

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        cargo: cargo || 'Professor',
        validationCode,
        isVerified: false
      });

      // Track analytics
      analytics.track(user.id, 'User Registered', {
        email: user.email,
        cargo: user.cargo
      });

      user.password = undefined;

      return res.status(201).json({
        user,
        token: generateToken({ id: user.id, cargo: user.cargo }),
      });
    } catch (err) {
      return res.status(400).json({ error: 'Falha no registro: ' + err.message });
    }
  },

  /**
   * @swagger
   * /login:
   *   post:
   *     summary: Autentica um usuário
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               email: { type: string }
   *               password: { type: string }
   *     responses:
   *       200:
   *         description: Token retornado
   */
  async login(req, res) {
    const { email, password } = req.body;

    try {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(400).json({ error: 'Usuário não encontrado' });
      }

      if (!await bcrypt.compare(password, user.password)) {
        return res.status(400).json({ error: 'Senha inválida' });
      }

      // Track analytics
      analytics.track(user.id, 'User Logged In', {
        email: user.email
      });

      user.password = undefined;

      return res.json({
        user,
        token: generateToken({ id: user.id, cargo: user.cargo }),
      });
    } catch (err) {
      return res.status(400).json({ error: 'Falha no login: ' + err.message });
    }
  },

  /**
   * @swagger
   * /verify:
   *   post:
   *     summary: Verifica a conta
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               email: { type: string }
   *               code: { type: string }
   *     responses:
   *       200:
   *         description: Sucesso
   */
  async verify(req, res) {
    const { email, code } = req.body;

    try {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
      }

      if (user.isVerified) {
        return res.status(400).json({ error: 'Usuário já verificado' });
      }

      if (user.validationCode !== code) {
        return res.status(400).json({ error: 'Código inválido' });
      }

      await user.update({ isVerified: true, validationCode: null });

      return res.json({ message: 'Conta verificada com sucesso' });
    } catch (err) {
      return res.status(400).json({ error: 'Erro na verificação' });
    }
  },

  /**
   * @swagger
   * /forgot-password:
   *   post:
   *     summary: Solicita redefinição de senha
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               email: { type: string }
   *     responses:
   *       200:
   *         description: E-mail enviado
   */
  async forgotPassword(req, res) {
    const { email } = req.body;

    try {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
      }

      const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
      
      await user.update({ validationCode: resetCode });

      return res.json({ message: 'Código de recuperação gerado', code: resetCode });
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao processar solicitação' });
    }
  },

  /**
   * @swagger
   * /reset-password:
   *   post:
   *     summary: Redefine a senha
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               email: { type: string }
   *               code: { type: string }
   *               newPassword: { type: string }
   *     responses:
   *       200:
   *         description: Senha alterada
   */
  async resetPassword(req, res) {
    const { email, code, newPassword } = req.body;

    try {
      const user = await User.findOne({ where: { email } });

      if (!user || user.validationCode !== code) {
        return res.status(400).json({ error: 'Código inválido ou usuário não encontrado' });
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      await user.update({ password: hashedPassword, validationCode: null });

      analytics.track(user.id, 'Password Reset Success');

      return res.json({ message: 'Senha redefinida com sucesso' });
    } catch (err) {
      return res.status(400).json({ error: 'Erro ao redefinir senha' });
    }
  },

  /**
   * @swagger
   * /logout:
   *   post:
   *     summary: Logout do usuário
   *     tags: [Auth]
   *     responses:
   *       200:
   *         description: Logout realizado
   */
  async logout(req, res) {
    // No JWT stateless, o logout geralmente é feito no client (removendo o token)
    // Mas podemos trackear o evento
    if (req.userId) {
      analytics.track(req.userId, 'User Logged Out');
    }
    return res.json({ message: 'Logout realizado com sucesso' });
  }
};
