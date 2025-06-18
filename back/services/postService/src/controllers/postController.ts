import Post from "../models/postModel";

const createPost = async (req: any, res: any) => {
  try {
    const userId = req.body.decodeJWT.id_authentication
    const newPost = new Post({
      id_user: userId,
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

    const examplePosts = [
      {
        id_user: userId,
        id_parent: 0,
        content: "Premier post ! Trop content de rejoindre cette plateforme !",
        tags: ["bienvenue", "nouveau"],
        mentions: [] as number[],
        nbLike: 0,
        datePost: new Date("2024-06-10T14:32:00Z"),
        dateLastModif: null as Date,
        isPublished: true,
        medias: [] as string[],
        reports: [] as string[],
      },
      {
        id_user: userId,
        id_parent: 0,
        content: "Quelqu'un connaît un bon tuto pour se lancer dans React ?",
        tags: ["react", "aide", "débutant"],
        mentions: [],
        nbLike: 2,
        datePost: new Date("2024-06-12T09:15:00Z"),
        dateLastModif: null,
        isPublished: true,
        medias: [],
        reports: [],
      },
      {
        id_user: userId,
        id_parent: 0,
        content: "Merci @devMaster pour tes super conseils",
        tags: ["remerciement", "entraide"],
        mentions: [], // ID de la personne mentionnée
        nbLike: 10,
        datePost: new Date("2024-06-12T09:15:00Z"),
        dateLastModif: null,
        isPublished: true,
        medias: [],
        reports: [],
      },
      {
        id_user: userId,
        id_parent: 0,
        content: "Petit brouillon darticle sur les hooks en React... à finaliser !",
        tags: ["react", "hooks", "draft"],
        mentions: [],
        nbLike: 0,
        datePost: new Date("2024-06-14T20:00:00Z"),
        dateLastModif: null,
        isPublished: false,
        medias: [],
        reports: [],
      },
      {
        id_user: userId,
        id_parent: 0,
        content: "Voici mon setup de bureau #workspace",
        tags: ["setup", "devlife", "photo"],
        mentions: [],
        nbLike: 0,
        datePost: new Date("2024-06-15T11:00:00Z"),
        dateLastModif: null,
        isPublished: true,
        medias: [], // image fictive
        reports: [],
      }
    ];
    await Post.insertMany(examplePosts);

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

const getPostByUserId = async (req: any, res: any) => {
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

      const tags = posts.flatMap(post =>
        post.tags.map((tag: string) => ({
          id: post.id_user,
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

export default { createPost, findAllPost, getPostByUserId, searchTags };
