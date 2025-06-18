import express from "express";
import userController from '../controllers/userController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";
const router = express.Router();

router.put('/saveUserInfos', isCorrectTokenMiddleWare(), requiredFieldBody(["pseudo", "at", "bio", "pp", "adress", "birthday"]), decodeTokenMiddleware(), userController.saveUserInfos);
router.get('/checkIfFirstLogin', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), userController.checkIfFirstLogin);
router.get('/searchUsers', isCorrectTokenMiddleWare(), userController.searchUsers);

export default router;