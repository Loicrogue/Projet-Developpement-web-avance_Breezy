import dotenv from "dotenv";
import axios from "axios"
dotenv.config();

const createPost = async (req: any, res: any) => {
    try {
        const bodyToSend: any = {
            ...req.body,
            decodeJWT: req.decodeToken,
        };

        const result = await axios.post(
            `${process.env.LINK_POST_SERVICE}/post/createPost`,
            bodyToSend,
            {
                headers: {
                    Authorization: req.headers.authorization,
                    'Content-Type': 'application/json',
                },
            }
        );

        return res.status(200).json(result.data);
    } catch (err: any) {
        console.error("Erreur dans createPost:", err?.response?.data || err.message || err);
        return res.status(500).json({
            error: err?.response?.data?.error || "Erreur serveur lors de la création du post",
        });
    }
};


const findAllPost = async(req: any, res: any) => {
    try{
        const result = await axios.get(`${process.env.LINK_POST_SERVICE}/post/findAllPost`);
        res.status(200).json(result.data);
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

const getPostByUserId = async(req: any, res: any) => {
    try{
        let id_user = req.query.id;
        if (id_user == -1){
            id_user = req.decodeToken.id_authentication
        }
        console.log("hrreeeeee");
        const result = await axios.get(
        `${process.env.LINK_POST_SERVICE}/post/getPostByUserId`,
        { params : { id_user: id_user } },
        );
        return res.status(200).json(result.data);
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

const searchTags = async(req: any, res: any) => {
    try{
        const result = await axios.get(`${process.env.LINK_POST_SERVICE}/post/searchTags`,
            {params : req.query}
        );
        res.status(200).json(result.data.result);
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

export default {createPost, findAllPost, getPostByUserId, searchTags}
