import express from "express";
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";
import postController from "../controllers/postController";
import isCorrectTokenMiddleWare from "../middlewares/isCorrectTokenMiddleWare";
import { upload } from "../middlewares/multerMiddleware";

const router = express.Router();

router.post(
  "/createPost",
  upload.single("file"),
  isCorrectTokenMiddleWare(),
  decodeTokenMiddleware(),
  postController.createPost,
);
router.put(
  "/editPost",
  upload.single("file"),
  isCorrectTokenMiddleWare(),
  decodeTokenMiddleware(),
  postController.editPost,
);
router.get(
  "/findAllPost",
  isCorrectTokenMiddleWare(),
  postController.findAllPost,
);

router.get(
  "/findAllChildrenPost",
  isCorrectTokenMiddleWare(),
  postController.findAllChildrenPost,
);

router.get(
  "/findPostById",
  isCorrectTokenMiddleWare(),
  postController.findPostById,
);

router.get(
  "/getPostByUserId",
  decodeTokenMiddleware(),
  postController.getPostByUserId,
);
router.get("/searchTags", postController.searchTags);

router.get(
  "/getPaginatedPosts",
  isCorrectTokenMiddleWare(),
  postController.getPaginatedPosts,
);

router.get(
  "/getPaginatedPostsByUser",
  isCorrectTokenMiddleWare(),
  postController.getPaginatedPostsByUser,
);

router.post("/likePost", isCorrectTokenMiddleWare(), decodeTokenMiddleware(), postController.toggleLike);
router.get(
  "/likeStatus",
  isCorrectTokenMiddleWare(),
  postController.getLikeStatus,
);

router.get(
  "/getPaginatedPostsSubscribe",
  isCorrectTokenMiddleWare(),
  postController.getPaginatedPostsSubscribe,
);

router.get(
  "/getPaginatedPostsByTags",
  isCorrectTokenMiddleWare(),
  postController.getPaginatedPostsByTags,
);

export default router;
