import dotenv from "dotenv";
import axios from "axios";
import notificationController from "./notificationController";

dotenv.config();

const createPost = async (req: any, res: any) => {
  try {
    const resultUser = await axios.get(
      `${process.env.LINK_USER_SERVICE}/user/getUserById`,
      {
        params: {
          id_authentication: req.decodeToken.id_authentication,
        },
      },
    );

    const bodyToSend: any = {
      ...req.body,
      decodeJWT: req.decodeToken,
      creator: resultUser.data,
      fileName: req.savedFilename,
    };

    const result = await axios.post(
      `${process.env.LINK_POST_SERVICE}/post/createPost`,
      bodyToSend,
      {
        headers: {
          Authorization: req.headers.authorization,
          "Content-Type": "application/json",
        },
      },
    );

    return res.status(200).json(result.data);
  } catch (err: any) {
    console.error(
      "Erreur dans createPost:",
      err?.response?.data || err.message || err,
    );
    return res.status(500).json({
      error:
        err?.response?.data?.error ||
        "Erreur serveur lors de la création du post",
    });
  }
};

const editPost = async (req: any, res: any) => {
  try {
    const resultUser = await axios.get(
      `${process.env.LINK_USER_SERVICE}/user/getUserById`,
      {
        params: {
          id_authentication: req.decodeToken.id_authentication,
        },
      },
    );

    const bodyToSend: any = {
      ...req.body,
      decodeJWT: req.decodeToken,
      creator: resultUser.data,
      fileName: req.savedFilename,
    };

    const result = await axios.put(
      `${process.env.LINK_POST_SERVICE}/post/editPost`,
      bodyToSend,
      {
        headers: {
          Authorization: req.headers.authorization,
          "Content-Type": "application/json",
        },
      },
    );

    return res.status(200).json(result.data);
  } catch (err: any) {
    console.error(
      "Erreur dans createPost:",
      err?.response?.data || err.message || err,
    );
    return res.status(500).json({
      error:
        err?.response?.data?.error ||
        "Erreur serveur lors de la création du post",
    });
  }
};

const findAllPost = async (req: any, res: any) => {
  try {
    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/findAllPost`,
    );
    return res.status(200).json(result.data);
  } catch (err: any) {
    return res.status(500).json(err);
  }
};

const findAllChildrenPost = async (req: any, res: any) => {
  try {
    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/findAllChildrenPost`,
      {
        params: {
          id_parent: req.query.id_parent,
        },
      },
    );
    res.status(200).json(result.data);
  } catch (err: any) {
    res.status(500).json(err);
  }
};

const getPostByUserId = async (req: any, res: any) => {
  try {
    let id_authentication = req.query.id;
    if (id_authentication == -1) {
      id_authentication = req.decodeToken.id_authentication;
    }
    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/getPostByUserId`,
      { params: { id_authentication: id_authentication } },
    );
    return res.status(200).json(result.data);
  } catch (err: any) {
    res.status(500).json(err);
  }
};

const searchUsers = async (req: any, res: any) => {
  try {
    const response = await axios.get(
      `${process.env.LINK_USER_SERVICE}/user/searchUsers`,
      {
        params: { query: req.query.query },
      },
    );
    res.status(response.status).json(response.data.result);
  } catch (err: any) {
    res.status(500).json(err.response.data);
  }
};

const findPostById = async (req: any, res: any) => {
  try {
    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/findPostById`,
      {
        params: {
          _id: req.query._id,
        },
      },
    );
    res.status(200).json(result.data[0]);
  } catch (err: any) {
    res.status(500).json(err);
  }
};

const searchTags = async (req: any, res: any) => {
  try {
    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/searchTags`,
      { params: req.query },
    );
    res.status(200).json({ tags: result.data.tags, posts: result.data.posts });
  } catch (err: any) {
    res.status(500).json(err);
  }
};

const getPaginatedPosts = async (req: any, res: any) => {
  try {
    const { limit, before, lastId } = req.query;

    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/getPaginatedPosts`,
      { params: { limit, before, lastId } },
    );

    return res.status(200).json(result.data);
  } catch (err: any) {
    console.error("Erreur dans getPaginatedPosts:", err?.response?.data || err);
    return res.status(500).json({
      error:
        err?.response?.data?.error ||
        "Erreur serveur lors de la récupération paginée des posts",
    });
  }
};

const getPaginatedPostsByUser = async (req: any, res: any) => {
  try {
    const { limit, before, lastId, id_authentication } = req.query;

    if (!id_authentication) {
      return res
        .status(400)
        .json({ error: "Paramètre 'id_authentication' requis" });
    }

    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/getPaginatedPostsByUser`,
      {
        params: { limit, before, lastId, id_authentication },
      },
    );

    return res.status(200).json(result.data);
  } catch (err: any) {
    console.error(
      "Erreur dans getPaginatedPostsByUser:",
      err?.response?.data || err,
    );
    return res.status(500).json({
      error:
        err?.response?.data?.error ||
        "Erreur serveur lors de la récupération des posts par utilisateur",
    });
  }
};

const toggleLike = async (req: any, res: any) => {
  try {
    const result = await axios.post(
      `${process.env.LINK_POST_SERVICE}/post/likePost`,
      req.body,
      { headers: req.headers },
    );
    if (result.status == 200) {
      const responseUser = await axios.get(
        `${process.env.LINK_PROFIL_SERVICE}/profil/getProfilInfos`,
        { params: { id_authentication: req.decodeToken.id_authentication } },
      );

      const result = await axios.get(
        `${process.env.LINK_POST_SERVICE}/post/findPostById`,
        { params: { _id: req.body.postId } },
      );
      notificationController.createNotification(
        result.data[0].creator.id_authentication,
        "like",
        responseUser.data.pseudo,
        responseUser.data.pp,
        req.decodeToken.id_authentication,
      );
    }
    res.status(200).json(result.data);
  } catch (err) {
    res.status(500).json(err?.response?.data || err.message || err);
  }
};

const getLikeStatus = async (req: any, res: any) => {
  try {
    const { postId, userId } = req.query;

    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/likeStatus`,
      {
        params: { postId, userId },
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
          Expires: "0",
        },
      },
    );

    res.status(200).json(result.data);
  } catch (err) {
    console.error("err", err);
    res.status(500).json(err?.response?.data || err.message || err);
  }
};

const getPaginatedPostsSubscribe = async (req: any, res: any) => {
  try {
    const { limit, before, lastId, jsonArray } = req.query;

    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/getPaginatedPostsSubscribe`,
      { params: { limit, before, lastId, jsonArray } },
    );

    return res.status(200).json(result.data);
  } catch (err: any) {
    console.error(
      "Erreur dans getPaginatedPostsSubscribe:",
      err?.response?.data || err,
    );
    return res.status(500).json({
      error:
        err?.response?.data?.error ||
        "Erreur serveur lors de la récupération paginée des posts",
    });
  }
};

const getPaginatedPostsByTags = async (req: any, res: any) => {
  try {
    const { limit, before, lastId, tags } = req.query;

    if (!tags) {
      return res.status(400).json({ error: "Paramètre 'tags' requis" });
    }

    const result = await axios.get(
      `${process.env.LINK_POST_SERVICE}/post/getPaginatedPostsByTags`,
      {
        params: { limit, before, lastId, tags },
      },
    );

    return res.status(200).json(result.data);
  } catch (err: any) {
    console.error(
      "Erreur dans getPaginatedPostsByTags:",
      err?.response?.data || err,
    );
    return res.status(500).json({
      error:
        err?.response?.data?.error ||
        "Erreur serveur lors de la récupération des posts par tags",
    });
  }
};

export default {
  createPost,
  findAllPost,
  findAllChildrenPost,
  getPostByUserId,
  searchUsers,
  searchTags,
  findPostById,
  getPaginatedPosts,
  getPaginatedPostsByUser,
  getPaginatedPostsSubscribe,
  getLikeStatus,
  toggleLike,
  editPost,
  getPaginatedPostsByTags,
};
