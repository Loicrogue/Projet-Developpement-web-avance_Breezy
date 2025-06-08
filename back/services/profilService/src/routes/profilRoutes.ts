import express from "express";
const router = express.Router();
import profilController from '../controllers/profilController';

import { requiredFieldBody } from '../middlewares/requiredFields.middleware';

router.post('/createProfil', requiredFieldBody(["id_authentication"]), profilController.createProfil);

export default router;