import express from "express";
const router = express.Router();
import postController from '../controllers/postController';

import { requiredFieldBody } from '../middlewares/requiredFields.middleware';

router.post('/createPost', requiredFieldBody(["id_authentication", "content"]), postController.createPost);

export default router;