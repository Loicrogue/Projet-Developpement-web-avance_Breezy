import express from "express";
import userController from '../controllers/userController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
const router = express.Router();

router.post('/saveUserInfos', requiredFieldBody(["id_authentication", "pseudo", "at", "bio", "pp", "adress", "birthday"]), userController.saveUserInfos);

export default router; 