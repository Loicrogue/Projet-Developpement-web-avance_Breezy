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

        const post1 = new Post({
          id_user: 1,
          id_parent: null,
          content: "Bonjour à tous ! 👋",
          tags: ["tags1", "tag2"],
          mentions: [],
          nbLike: 0,
          datePost: Date.now(),
          dateLastModif: null,
          isPublished: true,
          creator: {
            id_user: 1,
            at: "john_doe",
            profilePicture: "https://cdn.example.com/images/john.jpg",
            pseudo: "JohnDoe"
          },
          medias: [],
          reports: [],
        });
        await post1.save();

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

const getPostByUserId = async (req: any, res: any) => {
  try {
    const users = await Post.find({ "creator.id_user": req.query.id_user });
    res.status(200).json(users);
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
      }).select("creator.id_user tags")
        .limit(6);

      const tags = posts.flatMap(post =>
        post.tags.map((tag: string) => ({
          id: post.creator.id_user,
          name: '#' + tag,
          type: 'tag'
        }))
      );

      const uniqueTagMap = new Map<string, { id: number; name: string }>();
      
      for (const tag of tags) {
        if (!uniqueTagMap.has(tag.name)) {
          uniqueTagMap.set(tag.name, tag); // conserve la première occurrence
        }
      }

      const uniqueTags: { id: number; name: string }[] = Array.from(uniqueTagMap.values());
      const final = uniqueTags.filter(tag =>
        tag.name.toLowerCase().includes(search.toLowerCase())
      );

      res.status(200).json({result : final});
    }
    catch(err: any){
        res.status(500).json(err);
    }
}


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

export default { createPost, findAllPost, getPostByUserId, findAllChildrenPost, searchTags, findPostById };
