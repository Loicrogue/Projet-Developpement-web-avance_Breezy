import express from "express";
const router = express.Router();
import profilController from '../controllers/profilController';

import { requiredFieldBody } from '../middlewares/requiredFields.middleware';

router.post('/createProfil', requiredFieldBody(["id_authentication"]), profilController.createProfil);
router.post('/saveProfilInfos', requiredFieldBody(["id_authentication", "pseudo", "at", "bio", "pp", "adress", "birthday"]), profilController.saveProfilInfos);
router.post('/getProfilInfos', requiredFieldBody(["id_authentication"]), profilController.getProfilInfos);

export default router;