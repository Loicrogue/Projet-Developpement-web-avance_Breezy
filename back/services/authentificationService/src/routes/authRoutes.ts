import express from "express";
import authController from '../controllers/authController'
const router = express.Router();

router.post('/token', authController.refreshToken);
router.get('/isCorrectToken', authController.isCorrectToken);
router.post('/register', authController.register);
router.post('/login', authController.login);
router.delete('/logout', authController.logout);

export default router;