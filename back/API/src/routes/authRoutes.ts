import express from "express";
import authController from '../controllers/authController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";

const router = express.Router();

router.post('/token', requiredFieldBody(["token"]), authController.refreshToken);
router.get('/isCorrectTokenChecker', authController.isCorrectTokenChecker);
router.post('/register', requiredFieldBody(["mail", "password"]), authController.register);
router.post('/login', requiredFieldBody(["mail", "password"]), authController.login);
router.delete('/logout', requiredFieldBody(["token"]), authController.logout);

export default router;