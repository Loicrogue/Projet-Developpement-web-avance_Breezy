import express from "express";
const router = express.Router();
import userController from '../controllers/userController';
import requiredFieldBody from '../middlewares/requiredFieldsMiddleware';

router.post('/createUser', requiredFieldBody(['id_authentication']), userController.createUser);
router.post('/saveUserInfos', requiredFieldBody(["id_authentication", "pseudo", "at", "bio", "pp", "adress", "birthday"]), userController.saveUserInfos);
router.post('/checkIfFirstLogin', requiredFieldBody(['id_authentication']), userController.checkIfFirstLogin);

export default router;