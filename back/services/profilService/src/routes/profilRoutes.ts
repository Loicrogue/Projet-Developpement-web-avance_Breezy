import express from "express";
const router = express.Router();
import profilController from '../controllers/profilController';

import { requiredFieldBody } from '../middlewares/requiredFields.middleware';

router.post('/createProfil', requiredFieldBody(["id_authentication"]), profilController.createProfil);
router.put('/saveProfilInfos', requiredFieldBody(["id_authentication", "pseudo", "at", "birthday"]), profilController.saveProfilInfos);
router.put('/updateProfil', profilController.updateProfil);
router.get('/getProfilInfos', profilController.getProfilInfos);
router.post('/createConv', requiredFieldBody(["currentUser", "targetUser"]), profilController.createConv);
router.post('/updateFollower', profilController.updateFollower);
router.post('/updateSubscriber', profilController.updateSubscriber);
router.get('/getListSubscribers', profilController.getListSubscribers);
router.put('/toggleView', profilController.toggleView);

export default router;