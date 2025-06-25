import express from "express";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";
import notificationController from "../controllers/notificationController";

const router = express.Router();

router.get('/getNumberNotification', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), notificationController.getNumberNotification);
router.get('/getNotificationByIdUser', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), notificationController.getNotificationByIdUser);

export default router;

