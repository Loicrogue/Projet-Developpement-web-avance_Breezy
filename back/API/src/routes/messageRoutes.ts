import express from "express";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";
import messageController from "../controllers/messageController";

const router = express.Router();



export default router;