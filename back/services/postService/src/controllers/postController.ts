import Post from "../models/postModel";

const createPost = async(req: any, res: any) => {
    try{
        console.log('try createPost')
        const newPost = new Post({
            id_user: req.body.id_authentication,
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
        res.status(201).send("Post created");
    }
    catch(err: any){
        res.status(500).json(err);
    }
}

export default {createPost};