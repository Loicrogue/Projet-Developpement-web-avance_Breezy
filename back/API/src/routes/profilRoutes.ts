import express from "express";
import profilController from '../controllers/profilController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";
const router = express.Router();

router.get('/getProfilInfos', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), profilController.getProfilInfos)

export default router;