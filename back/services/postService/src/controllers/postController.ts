import Post from "../models/postModel";
import LikesPost from "../models/likesPostModel";

const createPost = async (req: any, res: any) => {
  try {
    const wordsTab: string[] = req.body.content.split(" ");
    let tags: string[] = [];
    let mentions: string[] = [];
    wordsTab.forEach((word) => {
      if (word[0] == "#") {
        tags.push(word.slice(1, word.length));
      }
      if (word[0] == "@") {
        mentions.push(word.slice(1, word.length));
      }
    });
    const newPost = new Post({
      id_authentication: req.body.decodeJWT.id_authentication,
      id_parent: req.body.id_parent == "" || null ? null : req.body.id_parent,
      content: req.body.content,
      tags: tags,
      mentions: mentions,
      nbLike: 0,
      datePost: Date.now(),
      dateLastModif: null,
      isPublished: true,
      creator: {
        id_authentication: req.body.decodeJWT.id_authentication,
        at: req.body.creator.at,
        pathProfilPicture: req.body.creator.pp ? req.body.creator.pp : 'no-pp.jpg',
        pseudo: req.body.creator.pseudo,
      },
      medias: req.body.fileName
        ? [{ pathMedia: req.body.fileName, order: 1 }]
        : [],
      reports: [],
    });
    await newPost.save();
    res.status(200).json({ post: newPost });
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const editPost = async (req: any, res: any) => {
  try {
    const wordsTab: string[] = req.body.content.split(" ");
    let tags: string[] = [];
    let mentions: string[] = [];
    wordsTab.forEach((word) => {
      if (word[0] == "#") {
        tags.push(word.slice(1, word.length));
      }
      if (word[0] == "@") {
        mentions.push(word.slice(1, word.length));
      }
    });

    let updatedPost;
    if (req.body.isOldImage) {
      updatedPost = await Post.findByIdAndUpdate(
        req.body.id,
        {
          content: req.body.content,
          tags,
          mentions,
          dateLastModif: Date.now(),
        },
        { new: true },
      );
    } else {
      updatedPost = await Post.findByIdAndUpdate(
        req.body.id,
        {
          content: req.body.content,
          tags,
          mentions,
          dateLastModif: Date.now(),
          medias: req.body.fileName
            ? [{ pathMedia: req.body.fileName, order: 1 }]
            : [],
        },
        { new: true },
      );
    }

    res.status(200).json({ post: updatedPost });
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
    const users = await Post.find({
      "creator.id_authentication": req.query.id_authentication,
    });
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
    }).limit(6);

    const tags = posts.flatMap((post) =>
      post.tags.map((tag: string) => ({
        id: post.creator.id_authentication,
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

    res.status(200).json({ tags: final, posts: posts });
  } catch (err: any) {
    res.status(500).json(err);
  }
};

const getPaginatedPostsByUser = async (req: any, res: any) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const before = req.query.before;
    const lastId = req.query.lastId;
    const id_authentication = req.query.id_authentication;

    if (!id_authentication) {
      return res
        .status(400)
        .json({ message: "Paramètre 'id_authentication' requis" });
    }

    // Construire la requête avec $and
    const query: any = {
      $and: [
        { id_parent: null },
        { "creator.id_authentication": id_authentication },
      ],
    };

    if (before && lastId) {
      const beforeDate = new Date(before);
      query.$and.push({
        $or: [
          { datePost: { $lt: beforeDate } },
          { datePost: beforeDate, _id: { $lt: lastId } },
        ],
      });
    }

    const posts = await Post.find(query)
      .sort({ datePost: -1, _id: -1 })
      .limit(limit);

    res.status(200).json(posts);
  } catch (err: any) {
    console.log(err);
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

const getPaginatedPosts = async (req: any, res: any) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const before = req.query.before;

    const query: any = {
      id_parent: null,
    };

    if (before) {
      const beforeDate = new Date(before);
      query.$or = [
        { datePost: { $lt: beforeDate } },
        { datePost: beforeDate, _id: { $lt: req.query.lastId } }, // en cas d'égalité de datePost
      ];
    }

    const posts = await Post.find(query)
      .sort({ datePost: -1, _id: -1 }) // ordre cohérent
      .limit(limit);

    res.status(200).json(posts);
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const toggleLike = async (req: any, res: any) => {
  try {
    const { postId, userId, increment, pseudo, at, profilPicture } = req.body;
    let status: number;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Récupérer ou créer le document LikesPost pour ce post
    let likesDoc = await LikesPost.findOne({ id_post: postId });
    if (!likesDoc) {
      likesDoc = new LikesPost({ id_post: postId, likedBy: [] });
    }

    const alreadyLikedIndex = likesDoc.likedBy.findIndex(
      (u) => u.id_authentication.toString() === userId.toString(),
    );

    if (increment) {
      if (alreadyLikedIndex === -1) {
        likesDoc.likedBy.push({
          id_authentication: userId,
          pseudo,
          at,
          profilPicture,
        });
        post.nbLike += 1;
        status = 200;
      }
    } else {
      if (alreadyLikedIndex !== -1) {
        likesDoc.likedBy.splice(alreadyLikedIndex, 1);
        post.nbLike = Math.max(0, post.nbLike - 1);
        status = 201;
      }
    }

    await likesDoc.save();
    post.markModified("nbLike");
    post.markModified("likedBy");
    await post.save();

    return res
      .status(status)
      .json({ nbLike: post.nbLike, likedBy: likesDoc.likedBy });
  } catch (err: any) {
    console.error(err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

const getLikeStatus = async (req: any, res: any) => {
  try {
    const { postId, userId } = req.query;

    if (!postId || !userId) {
      return res
        .status(400)
        .json({ message: "postId and userId are required" });
    }

    const likesDoc = await LikesPost.findOne({ id_post: postId });
    if (!likesDoc) return res.json({ liked: false });

    const liked = likesDoc.likedBy.some(
      (u) => u.id_authentication.toString() === userId.toString(),
    );

    return res.json({ liked });
  } catch (err) {
    console.error("err", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

const getPaginatedPostsSubscribe = async (req: any, res: any) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const before = req.query.before;
    const lastId = req.query.lastId;

    const listSubscribers = JSON.parse(req.query.jsonArray || "[]");

    if (!Array.isArray(listSubscribers) || listSubscribers.length === 0) {
      return res
        .status(400)
        .json({ message: "Liste de créateurs invalide ou vide" });
    }

    const idAuthentications = listSubscribers.map(
      (s: any) => s.id_authentication,
    );

    const query: any = {
      $and: [
        { id_parent: null },
        { "creator.id_authentication": { $in: idAuthentications } },
      ],
    };

    if (before && lastId) {
      const beforeDate = new Date(before);
      query.$and.push({
        $or: [
          { datePost: { $lt: beforeDate } },
          { datePost: beforeDate, _id: { $lt: lastId } },
        ],
      });
    }

    const posts = await Post.find(query)
      .sort({ datePost: -1, _id: -1 })
      .limit(limit);

    res.status(200).json(posts);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur", error: err });
  }
};

const getPaginatedPostsByTags = async (req: any, res: any) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const before = req.query.before;
    const lastId = req.query.lastId;
    const tags = req.query.tags;

    if (!tags) {
      return res.status(400).json({ message: "Paramètre 'tags' requis" });
    }

    // On s'attend à recevoir les tags en chaîne séparée par des virgules, ex: "tag1,tag2"
    const tagsArray = Array.isArray(tags)
      ? tags
      : tags.split(",").map((tag: string) => tag.trim());

    // Construire la requête avec $and
    const query: any = {
      $and: [
        { id_parent: null },
        { tags: { $in: tagsArray } }, // filtre sur les tags
      ],
    };

    if (before && lastId) {
      const beforeDate = new Date(before);
      query.$and.push({
        $or: [
          { datePost: { $lt: beforeDate } },
          { datePost: beforeDate, _id: { $lt: lastId } },
        ],
      });
    }

    const posts = await Post.find(query)
      .sort({ datePost: -1, _id: -1 })
      .limit(limit);

    res.status(200).json(posts);
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

export default {
  createPost,
  findAllPost,
  getPostByUserId,
  findAllChildrenPost,
  searchTags,
  findPostById,
  getPaginatedPosts,
  getPaginatedPostsByUser,
  getPaginatedPostsSubscribe,
  toggleLike,
  getLikeStatus,
  editPost,
  getPaginatedPostsByTags,
};
