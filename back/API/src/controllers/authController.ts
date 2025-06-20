import dotenv from "dotenv";
import axios from "axios"
dotenv.config();

/*
pour le header
const response = await axios.post('http://auth-service:3000/someProtectedRoute', req.body, {
  headers: {
    Authorization: req.headers.authorization,
    'Content-Type': 'application/json'
  }
});
*/

const refreshToken = async(req: any, res: any) => {
    try{
        const response = await axios.post(`${process.env.LINK_AUTH_SERVICE}/auth/token`, req.body);
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        if (err.response) {
        res.status(err.response.status || 500).json(err.response.data);
    } else {
        res.status(500).json({ error: err.message || 'Internal server error' });
    }
    }
};

const register = async (req: any, res: any) => {
    try {

        const responseAuth = await axios.post(`${process.env.LINK_AUTH_SERVICE}/auth/register`, req.body);
        
        const responseUser = await axios.post( `${process.env.LINK_USER_SERVICE}/user/createUser`,{
                id_authentication: (responseAuth.data as any).id_authentication
            }
        );
        console.log("...............2");

        const responseProfil = await axios.post( `${process.env.LINK_PROFIL_SERVICE}/profil/createProfil`,{
                id_authentication: (responseAuth.data as any).id_authentication
            }
        );
        console.log("...............3");

        res.status(200).json(responseAuth.data);
    } catch (err: any) {
        res.status(500).json(err.response.data);
    }
};

const login = async(req: any, res: any) => {
    try{
        const response = await axios.post(`${process.env.LINK_AUTH_SERVICE}/auth/login`, req.body);
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

const isCorrectToken = async(req: any, res: any) => {
    try{
        const response = await axios.get(`${process.env.LINK_AUTH_SERVICE}/auth/isCorrectToken`, {
            headers: {
                Authorization: req.headers.authorization,
                'Content-Type': 'application/json'
            }
        });
        return response.data.message;
    }
    catch(err: any){
        return false;
    }
};

const isCorrectTokenChecker = async(req: any, res: any) => {
    try{
        const response = await axios.get(`${process.env.LINK_AUTH_SERVICE}/auth/isCorrectToken`, {
            headers: {
                Authorization: req.headers.authorization,
                'Content-Type': 'application/json'
            }
        });
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

const getDecodeUserByToken = async(req: any, res : any) => {
    try{
        const response : any = await axios.get(`${process.env.LINK_AUTH_SERVICE}/auth/getDecodeUserByToken`, {
            headers: {
                Authorization: req.headers.authorization,
                'Content-Type': 'application/json'
            }
        });
        return response.data.decodeJWT;
    }
    catch(err: any){
        res.status(500).json(err);
    }
};


const logout = async (req: any, res: any) => {
    try{
        const response = await axios.delete(`${process.env.LINK_AUTH_SERVICE}/auth/logout`, req.body);
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

export default {refreshToken, register, login, logout, isCorrectToken, getDecodeUserByToken, isCorrectTokenChecker}