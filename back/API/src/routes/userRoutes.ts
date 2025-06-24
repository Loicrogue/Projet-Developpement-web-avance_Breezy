import express from "express";
import userController from '../controllers/userController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";
import { upload } from "../middlewares/multerMiddleware";
const router = express.Router();

router.put('/saveUserInfos', upload.single('file'), isCorrectTokenMiddleWare(), requiredFieldBody(["pseudo", "at", "bio", "adress", "birthday"]), decodeTokenMiddleware(), userController.saveUserInfos);
router.get('/checkIfFirstLogin', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), userController.checkIfFirstLogin);
router.get('/searchUsers', isCorrectTokenMiddleWare(), userController.searchUsers);
router.get('/decodeToken', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), userController.decodeToken);


export default router;