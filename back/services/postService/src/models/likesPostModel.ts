import mongoose from "mongoose";
import { linkedUserSchema } from "./postModel";

const LikesPostSchema = new mongoose.Schema({
  id_post: {
    type: String,
    required: true,
    unique: true,
  },
  likedBy: {
    type: [linkedUserSchema],
    default: [],
  },
});

// Crée le modèle
const LikesPost = mongoose.model("LikesPost", LikesPostSchema);

export default LikesPost;
