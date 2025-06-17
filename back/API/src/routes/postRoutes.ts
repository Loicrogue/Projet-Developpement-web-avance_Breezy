import express from "express";
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import postController from "../controllers/postController"

const router = express.Router();

router.post('/createPost', decodeTokenMiddleware(), postController.createPost);
router.get('/findAllPost', postController.findAllPost);
router.get('/findPostByUserId',decodeTokenMiddleware(), postController.findPostByUserId);
router.get('/searchTags', postController.searchTags);

export default router;  