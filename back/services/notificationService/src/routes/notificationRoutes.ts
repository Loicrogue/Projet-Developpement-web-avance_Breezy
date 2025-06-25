import express from "express";
const router = express.Router();
import notificationController from '../controllers/notificationController';
import requiredFieldBody from '../middlewares/requiredFieldsMiddleware';

router.get('/getNumberNotification', notificationController.getNumberNotification);
router.get('/getNotificationByIdUser', notificationController.getNotificationByIdUser);
router.post('/createNotification', notificationController.createNotification);


export default router;