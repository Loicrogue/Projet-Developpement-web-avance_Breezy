import dotenv from "dotenv";
import axios from "axios"
dotenv.config();

const getProfilInfos = async (req: any, res: any) => {
    try{
        let id_authentication = req.query.id;
        if (id_authentication == -1){
            id_authentication = req.decodeToken.id_authentication
        }
        const response = await axios.get(`${process.env.LINK_PROFIL_SERVICE}/profil/getProfilInfos`,
            {params: {id_authentication : id_authentication}}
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

const subscribe = async (req: any, res: any) => {
    try{

        const responseF = await axios.post(`${process.env.LINK_PROFIL_SERVICE}/profil/updateFollower`,{
            connectedUser : req.body.connectedUser, 
            creator : req.body.creator
        });
        if(responseF.status != 201){
            res.status(responseF.status).json(responseF.data);
        }

        const responseS = await axios.post(`${process.env.LINK_PROFIL_SERVICE}/profil/updateSubscriber`,{
            connectedUser : req.body.connectedUser, 
            creator : req.body.creator
        });
        if(responseS.status != 201){
            res.status(responseS.status).json(responseS.data);
        }

        res.status(200).json("ok");
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};


const getListSubscribers = async (req: any, res: any) => {
    try{
        const response = await axios.get(`${process.env.LINK_PROFIL_SERVICE}/profil/getListSubscribers`,
            {params: {id_authentication : req.query.id_authentication}});

        if(response.status == 200){
            if(response.data)
                res.status(response.status).json(response.data.subscribers.subscribers);
            else 
                res.status(response.status).json(null);
        }
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};


export default {getProfilInfos, updateProfil, subscribe, getListSubscribers};