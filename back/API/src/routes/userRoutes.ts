import express from "express";
import userController from '../controllers/userController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
const router = express.Router();

router.put('/saveUserInfos', requiredFieldBody(["pseudo", "at", "bio", "pp", "adress", "birthday"]), decodeTokenMiddleware(), userController.saveUserInfos);
router.get('/checkIfFirstLogin', decodeTokenMiddleware(), userController.checkIfFirstLogin);
router.get('/searchUsers', userController.searchUsers);

export default router;