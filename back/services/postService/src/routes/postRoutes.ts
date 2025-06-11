import express from "express";
const router = express.Router();
import postController from '../controllers/postController';

import { requiredFieldBody } from '../middlewares/requiredFields.middleware';

router.post('/createPost', requiredFieldBody(["decodeToken", "content"]), postController.createPost);

router.get('/findAllPost', postController.findAllPost);

export default router;