import express from "express";
const router = express.Router();
//import messageController from '../controllers/messageController';
import  requiredFieldBody from '../middlewares/requiredFieldsMiddleware';

//router.post('/createConv', requiredFieldBody(["decodeJWT", "targetUser"]), messageController.createConv);
//router.get('/getConvs', messageController.getConvs);

export default router;