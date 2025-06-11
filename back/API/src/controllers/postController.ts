import dotenv from "dotenv";
import axios from "axios"
dotenv.config();

const createPost = async(req: any, res: any) => {
    try{
        const bodyToSend:any = {
            ...req.body,              
            decodeToken: req.decodeToken.decodeJWT, 
        };
        console.log(bodyToSend)
        const result = await axios.post(`${process.env.LINK_POST_SERVICE}/post/createPost`, bodyToSend, {
                headers: {
                    Authorization: req.headers.authorization,
                    'Content-Type': 'application/json',
                },
            }
        );

        res.status(200).json(result);
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

export default {createPost}
