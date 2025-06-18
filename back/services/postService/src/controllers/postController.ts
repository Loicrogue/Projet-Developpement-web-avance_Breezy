import Post from "../models/postModel";

const createPost = async(req: any, res: any) => {
    try{
        const newPost = new Post({
            id_user: req.body.decodeJWT.id_authentication,
            id_parent: req.body.id_parent,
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
                profilePicture: req.body.creator.pp,
                pseudo: req.body.creator.pseudo
            },
            medias: [],
            reports: [],
        });
        await newPost.save();
        res.status(200).json("Post created");
    }
    catch(err: any){
        console.log(err);
        res.status(500).json(err);
    }
}

const findAllPost = async(req: any, res: any) => {
    try{
        res.status(200).json(await Post.find({
            id_parent: null
        }));
    }
    catch(err: any){
        console.log(err);
        res.status(500).json(err);
    }
}

const findAllChildrenPost = async(req: any, res: any) => {
    try{
        res.status(200).json(await Post.find({
            id_parent: req.query.id_parent
        }));
    }
    catch(err: any){
        console.log(err);
        res.status(500).json(err);
    }
}

const findPostByUserId = async (req: any, res: any) => {
  try {
    res.status(200).json(await Post.find({ id_user: req.query.id_user }));
  } catch (err: any) {
    console.log(err);
    res.status(500).json(err);
  }
};

const findPostById = async(req: any, res: any) => {
    try{
        res.status(200).json(await Post.find({
            _id: req.query._id
        }));
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

export default {createPost, findAllPost, findAllChildrenPost, findPostByUserId, findPostById};