import dotenv from "dotenv";
import axios from "axios"
dotenv.config();

const getProfilInfos = async (req: any, res: any) => {
    try{
        let id_user = req.query.id;
        console.log("iduser", id_user, req.decodeToken.id_authentication);
        if (id_user == -1){
            id_user = req.decodeToken.id_authentication
        }
        const response = await axios.get(`${process.env.LINK_PROFIL_SERVICE}/profil/getProfilInfos`,
            {params: {id_authentication : id_user}}
        );
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

const updateProfil = async (req: any, res: any) => {
    try{
        const response = await axios.put(`${process.env.LINK_PROFIL_SERVICE}/profil/updateProfil`,
           {...req.body, id_authentication: req.decodeToken.id_authentication}
        );
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

export default {getProfilInfos, updateProfil};