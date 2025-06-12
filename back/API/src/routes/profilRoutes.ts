import express from "express";
import profilController from '../controllers/profilController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
const router = express.Router();

router.post('/getProfilInfos', decodeTokenMiddleware(), profilController.getProfilInfos)

export default router;