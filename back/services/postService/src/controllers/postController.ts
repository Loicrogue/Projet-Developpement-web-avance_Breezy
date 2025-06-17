import Post from "../models/postModel";

const createPost = async (req: any, res: any) => {
  try {
    const newPost = new Post({
      id_user: req.body.decodeJWT.id_authentication,
      id_parent: 0,
      content: req.body.content,
      tags: [],
      mentions: [],
      nbLike: 0,
      datePost: Date.now(),
      dateLastModif: null,
      isPublished: true,
      medias: [],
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
    res.status(200).json(await Post.find({}));
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const findPostByUserId = async (req: any, res: any) => {
  try {
    res.status(200).json(await Post.find({ id_user: req.query.id_user }));
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const searchTags = async(req: any, res: any) => {
    try{

        const search = req.query.query;

        const posts = await Post.find({
        tags: {
          $elemMatch: {
            $regex: search,
            $options: "i" // insensible à la casse
          }
        }
      }).select("id_user tags")
        .limit(6);

      const tags = posts.map(post => ({
        id: post.id_user,
        name: '#'+post.tags
      }));
      console.log('.................', tags);
      res.status(200).json({result : tags});
    }
    catch(err: any){
        res.status(500).json(err);
    }
}

export default { createPost, findAllPost, findPostByUserId, searchTags };
