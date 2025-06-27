import express from "express";
const router = express.Router();
import userController from '../controllers/userController';
import requiredFieldBody from '../middlewares/requiredFieldsMiddleware';

router.post('/createUser', requiredFieldBody(['id_authentication']), userController.createUser);
router.put('/updateUser', requiredFieldBody(['id_authentication', 'pseudo']), userController.updateUser);
router.put('/saveUserInfos', requiredFieldBody(["id_authentication", "pseudo", "at", "birthday"]), userController.saveUserInfos);
router.get('/checkIfFirstLogin', userController.checkIfFirstLogin);
router.get('/getUserById', userController.getUserById);
router.get('/searchUsers', userController.searchUsers);

export default router;