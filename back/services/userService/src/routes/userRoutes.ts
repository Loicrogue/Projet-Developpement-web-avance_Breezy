import express from "express";
const router = express.Router();
import userController from '../controllers/userController';
import requiredFields from '../middlewares/requiredFieldsMiddleware';

router.post('/createUser', requiredFields(['id_authentication']), userController.createUser);
router.post('/saveUserInfos', requiredFields(["id_authentication", "pseudo", "at", "bio", "pp", "adress", "birthday"]), userController.saveUserInfos);

export default router;