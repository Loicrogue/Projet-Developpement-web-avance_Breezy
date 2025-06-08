import express from "express";
import authController from '../controllers/authController'
import authenticateToken from '../middlewares/tokenCheckMiddleware'
const router = express.Router();

router.get('/', authenticateToken, authController.testRoute);
router.post('/token', authController.refreshToken);
router.post('/register', authController.register);
router.post('/login', authController.login);
router.delete('/logout', authController.logout);

export default router;