import express from "express";
import requiredFieldBody from "../middlewares/requiredFieldsMiddleware";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import postController from "../controllers/postController"

const router = express.Router();

router.post('/createPost', decodeTokenMiddleware(), postController.createPost);


export default router;