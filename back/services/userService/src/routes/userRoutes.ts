import express from "express";
const router = express.Router();
import userController from '../controllers/userController';
import requiredFields from '../middlewares/requiredFieldsMiddleware'

router.post('/createUser', requiredFields(['id_authentication']), userController.createUser);

export default router;