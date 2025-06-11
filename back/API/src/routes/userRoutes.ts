import express from "express";
import userController from '../controllers/userController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
const router = express.Router();

router.post('/saveUserInfos', requiredFieldBody(["pseudo", "at", "bio", "pp", "adress", "birthday"]), decodeTokenMiddleware(), userController.saveUserInfos);
router.post('/checkIfFirstLogin', decodeTokenMiddleware(), userController.checkIfFirstLogin);

export default router;