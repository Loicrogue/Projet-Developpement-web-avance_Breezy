import express from "express";
import profilController from '../controllers/profilController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";
const router = express.Router();

router.get('/getProfilInfos', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), profilController.getProfilInfos);
router.put('/updateProfil', isCorrectTokenMiddleWare(), decodeTokenMiddleware() , profilController.updateProfil);
router.post('/createConv', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), profilController.createConv);

export default router;