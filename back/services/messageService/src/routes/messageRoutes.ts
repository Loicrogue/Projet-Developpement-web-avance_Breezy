import express from "express";
const router = express.Router();
import messageController from '../controllers/messageController';
import  requiredFieldBody from '../middlewares/requiredFieldsMiddleware';

router.post('/addMessage', messageController.addMessage);
router.get('/getMessages', messageController.getMessages);

export default router;