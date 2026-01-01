const express = require('express');
const router = express.Router();

const AuthController = require('../controllers/AuthController');
const AulaController = require('../controllers/AulaController');
const RelatorioController = require('../controllers/RelatorioController');
const UserActivityController = require('../controllers/UserActivityController');
const FileController = require('../controllers/FileController');
const authMiddleware = require('../middlewares/auth');
const multer = require('multer');
const upload = multer();

// Rotas Públicas
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.post('/verify', AuthController.verify);
router.post('/forgot-password', AuthController.forgotPassword);
router.post('/reset-password', AuthController.resetPassword);

// Aliases para compatibilidade com o Front-end antigo (v1)
router.post('/users/register', AuthController.register);
router.post('/users/login', AuthController.login);
router.post('/users/request-password-reset', AuthController.forgotPassword);

// Rotas Privadas (Requerem Token)
router.use(authMiddleware);

router.post('/logout', AuthController.logout);

// Aulas
router.get('/aulas', AulaController.index);
router.get('/aulas/MostarAulas', AulaController.index); // Alias front antigo
router.get('/aulas/AulasConcluidas', AulaController.getAulasConcluidas); // Alias front antigo
router.get('/aulas/aula-id/:id', AulaController.show); // Alias front antigo
router.get('/aulas/pendentes', AulaController.getAulasPendentes);
router.get('/aulas/concluidas', AulaController.getAulasConcluidas);
router.get('/aulas/:id', AulaController.show);
router.post('/aulas', AulaController.store);
router.put('/aulas/:id', AulaController.update);
router.delete('/aulas/:id', AulaController.delete);
router.patch('/aulas/:id/concluir', AulaController.concluir);
router.patch('/aulas/:id/desconcluir', AulaController.desconcluir);

// Relatórios
router.get('/relatorios/semanal', RelatorioController.getRelatorioSemanal);
router.get('/relatorios/relatorio-semanal', RelatorioController.getRelatorioSemanal); // Alias front antigo
router.get('/relatorios/materias', RelatorioController.getMateriasMaisSubstituicoes);
router.get('/relatorios/materias-mais-substituicoes', RelatorioController.getMateriasMaisSubstituicoes); // Alias front antigo
router.get('/relatorios/total-concluidas', RelatorioController.getTotalAulasConcluidas);
router.get('/relatorios/total-aulas-concluidas', RelatorioController.getTotalAulasConcluidas); // Alias front antigo
router.get('/relatorios/por-mes', RelatorioController.getAulasPorMes);

// Atividades
router.post('/activities', UserActivityController.store);
router.post('/users/activity', UserActivityController.store); // Alias front antigo
router.get('/activities/:userId', UserActivityController.index);

// Arquivos
router.post('/aulas/:classId/files', upload.single('file'), FileController.upload);
router.get('/aulas/:classId/files', FileController.listByClass);
router.get('/files/:id', FileController.download);

module.exports = router;
