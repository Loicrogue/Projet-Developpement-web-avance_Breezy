import express from "express";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";
import messageController from "../controllers/messageController";
import { upload } from "../middlewares/multerMiddleware";

const router = express.Router();

router.post('/addMessage', upload.single('file'), isCorrectTokenMiddleWare(), decodeTokenMiddleware(), messageController.addMessage);
router.get('/getMessages', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), messageController.getMessages);

export default router;