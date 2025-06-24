import Post from "../models/postModel";

const createPost = async(req: any, res: any) => {
    try{

      const wordsTab : string[] = req.body.content.split(" ");
      let tags : string[] = [];
      let mentions : string[] = [];
      wordsTab.forEach(word => {
          if(word[0] == "#"){
              tags.push(word.slice(1,word.length));
          }
          if(word[0] == "@"){
              mentions.push(word.slice(1,word.length));
          }
      });

        const newPost = new Post({
            id_authentication: req.body.decodeJWT.id_authentication,
            id_parent: req.body.id_parent == '' || null ? null : req.body.id_parent,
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
                pathProfilPicture: req.body.creator.pp,
                pseudo: req.body.creator.pseudo
            },
            medias: req.body.fileName ? [{ pathMedia: req.body.fileName, order: 1 }] : [],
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
        const listPost = await Post.find({
            id_parent: null
        });
        res.status(200).json(listPost);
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
    const users = await Post.find({ "creator.id_authentication": req.query.id_authentication });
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
      })
        .limit(6);

      const tags = posts.flatMap(post =>
        post.tags.map((tag: string) => ({
          id: post.creator.id_authentication,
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

      res.status(200).json({tags : final, posts : posts});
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
