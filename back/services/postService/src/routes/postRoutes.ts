import express from "express";

const router = express.Router();
import postController from "../controllers/postController";

import { requiredFieldBody } from "../middlewares/requiredFields.middleware";

router.post(
  "/createPost",
  requiredFieldBody(["decodeJWT", "content"]),
  postController.createPost,
);
router.put(
  "/editPost",
  requiredFieldBody(["decodeJWT", "content"]),
  postController.editPost,
);
router.get("/findAllPost", postController.findAllPost);
router.get("/findAllChildrenPost", postController.findAllChildrenPost);
router.get("/findPostById", postController.findPostById);
router.get("/getPostByUserId", postController.getPostByUserId);
router.get("/searchTags", postController.searchTags);
router.get("/getPaginatedPosts", postController.getPaginatedPosts);
router.get("/getPaginatedPostsByUser", postController.getPaginatedPostsByUser);
router.post('/likePost', postController.toggleLike);
router.get("/likeStatus", postController.getLikeStatus);
router.get("/getPaginatedPostsSubscribe", postController.getPaginatedPostsSubscribe);
router.get("/getPaginatedPostsByTags", postController.getPaginatedPostsByTags);

export default router;
