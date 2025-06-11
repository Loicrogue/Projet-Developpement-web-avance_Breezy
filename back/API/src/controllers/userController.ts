import dotenv from "dotenv";
import axios from "axios"
dotenv.config();
import decodeTokenMiddleware from "../middlewares/decodeTokenMiddleware";

const saveUserInfos = async (req: any, res: any) => {
    try{
        const response = await axios.post(`${process.env.LINK_USER_SERVICE}/user/saveUserInfos`,decodeTokenMiddleware(), req.body);
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

export default {saveUserInfos};