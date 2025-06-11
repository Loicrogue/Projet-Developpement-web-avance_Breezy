import dotenv from "dotenv";
import axios from "axios"
dotenv.config();

const saveUserInfos = async (req: any, res: any) => {
    try{
        const response = await axios.post(`${process.env.LINK_USER_SERVICE}/user/saveUserInfos`,{...req.body, id_authentication: req.decodeToken.id_authentication});
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

const checkIfFirstLogin = async (req: any, res: any) => {
    try{
        const response = await axios.post(`${process.env.LINK_USER_SERVICE}/user/checkIfFirstLogin`,{id_authentication : req.decodeToken.id_authentication});
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

export default {saveUserInfos, checkIfFirstLogin};