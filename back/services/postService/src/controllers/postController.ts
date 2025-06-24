import Post from "../models/postModel";
import LikesPost from "../models/likesPostModel";

const createPost = async (req: any, res: any) => {
  try {
    const newPost = new Post({
      id_user: req.body.decodeJWT.id_authentication,
      id_parent: req.body.id_parent == "" || null ? null : req.body.id_parent,
      content: req.body.content,
      tags: [],
      mentions: [],
      nbLike: 0,
      datePost: Date.now(),
      dateLastModif: null,
      isPublished: true,
      creator: {
        id_user: req.body.decodeJWT.id_authentication,
        at: req.body.creator.at,
        profilPicture: req.body.creator.pp,
        pseudo: req.body.creator.pseudo,
      },
      medias: req.body.fileName
        ? [{ pathMedia: req.body.fileName, order: 1 }]
        : [],
      reports: [],
    });
    await newPost.save();
    res.status(200).json("Post created");
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const findAllPost = async (req: any, res: any) => {
  try {
    const listPost = await Post.find({
      id_parent: null,
    });
    res.status(200).json(listPost);
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const findAllChildrenPost = async (req: any, res: any) => {
  try {
    res.status(200).json(
      await Post.find({
        id_parent: req.query.id_parent,
      }),
    );
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const getPostByUserId = async (req: any, res: any) => {
  try {
    const users = await Post.find({ "creator.id_user": req.query.id_user });
    res.status(200).json(users);
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const searchTags = async (req: any, res: any) => {
  try {
    const search = req.query.query;

    const posts = await Post.find({
      tags: {
        $elemMatch: {
          $regex: search,
          $options: "i", // insensible à la casse
        },
      },
    })
      .select("creator.id_user tags")
      .limit(6);

    const tags = posts.flatMap((post) =>
      post.tags.map((tag: string) => ({
        id: post.creator.id_user,
        name: "#" + tag,
        type: "tag",
      })),
    );

    const uniqueTagMap = new Map<string, { id: number; name: string }>();

    for (const tag of tags) {
      if (!uniqueTagMap.has(tag.name)) {
        uniqueTagMap.set(tag.name, tag); // conserve la première occurrence
      }
    }

    const uniqueTags: { id: number; name: string }[] = Array.from(
      uniqueTagMap.values(),
    );
    const final = uniqueTags.filter((tag) =>
      tag.name.toLowerCase().includes(search.toLowerCase()),
    );

    res.status(200).json({ result: final });
  } catch (err: any) {
    res.status(500).json(err);
  }
};

const findPostById = async (req: any, res: any) => {
  try {
    res.status(200).json(
      await Post.find({
        _id: req.query._id,
      }),
    );
  } catch (err: any) {
    res.status(500).json(err);
  }
};

const toggleLike = async (req: any, res: any) => {
  try {
    const { postId, userId, increment, pseudo, at, profilPicture } = req.body;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Récupérer ou créer le document LikesPost pour ce post
    let likesDoc = await LikesPost.findOne({ id_post: postId });
    if (!likesDoc) {
      likesDoc = new LikesPost({ id_post: postId, likedBy: [] });
    }

    const alreadyLikedIndex = likesDoc.likedBy.findIndex(
      (u) => u.id_user === userId,
    );

    if (increment) {
      if (alreadyLikedIndex === -1) {
        // Ajouter le like
        likesDoc.likedBy.push({ id_user: userId, pseudo, at, profilPicture });
        post.nbLike += 1;
      }
    } else {
      if (alreadyLikedIndex !== -1) {
        // Retirer le like
        likesDoc.likedBy.splice(alreadyLikedIndex, 1);
        post.nbLike = Math.max(0, post.nbLike - 1);
      }
    }

    await likesDoc.save();
    await post.save();

    return res.json({ nbLike: post.nbLike, likedBy: likesDoc.likedBy });
  } catch (err: any) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

export default {
  createPost,
  findAllPost,
  getPostByUserId,
  findAllChildrenPost,
  searchTags,
  findPostById,
  toggleLike,
};
