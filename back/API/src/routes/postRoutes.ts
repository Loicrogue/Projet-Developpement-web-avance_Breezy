import express from "express";
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import postController from "../controllers/postController"
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";

const router = express.Router();

router.post('/createPost', isCorrectTokenMiddleWare(), decodeTokenMiddleware(), postController.createPost);
router.get('/findAllPost', isCorrectTokenMiddleWare(), postController.findAllPost);

router.get('/findAllChildrenPost', isCorrectTokenMiddleWare(), postController.findAllChildrenPost);

router.get('/findPostById', isCorrectTokenMiddleWare(), postController.findPostById);

router.get('/findPostByUserId',decodeTokenMiddleware(), postController.findPostByUserId);
router.get('/searchTags', postController.searchTags);

export default router;  