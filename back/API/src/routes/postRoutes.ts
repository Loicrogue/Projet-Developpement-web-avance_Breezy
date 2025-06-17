import express from "express";
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import postController from "../controllers/postController"

const router = express.Router();

router.post('/createPost', decodeTokenMiddleware(), postController.createPost);

router.get('/findAllPost', postController.findAllPost);

router.get('/findAllChildrenPost', postController.findAllChildrenPost);

router.get('/findPostById', postController.findPostById);


export default router;