import express from "express";
import profilController from '../controllers/profilController'
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
const router = express.Router();

router.get('/getProfilInfos', decodeTokenMiddleware(), profilController.getProfilInfos)
router.put('/updateProfil', decodeTokenMiddleware(), profilController.updateProfil)

export default router;