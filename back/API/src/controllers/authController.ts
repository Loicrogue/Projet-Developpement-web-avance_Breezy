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
        res.status(500).json(err);
    }
};

const register = async (req: any, res: any) => {
    try {
       const response = await axios.post(`${process.env.LINK_AUTH_SERVICE}/auth/register`, req.body);
        res.status(response.status).json(response.data);
    } catch (err: any) {
        res.status(500).json(err);
    }
};


const login = async(req: any, res: any) => {
    try{
        const response = await axios.post(`${process.env.LINK_AUTH_SERVICE}/auth/login`, req.body);
        res.status(response.status).json(response.data);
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
        res.status(500).json(err);
    }
};

export default {refreshToken, register, login, logout}