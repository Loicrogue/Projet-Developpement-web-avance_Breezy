import dotenv from "dotenv";
import axios from "axios";
import notificationController from "../controllers/notificationController";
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
        // const response2 = await axios.post(`${process.env.LINK_AUTH_SERVICE}/auth/token`, req.body);
        //         res.status(response.status).json(response.data);
        res.status(response.status).json(response.data);
    }
    catch(err: any){
        res.status(500).json(err.response.data);
    }
};

const saveProfilInfos = async (req: any, res: any) => {
    try{
        const response = await axios.put(`${process.env.LINK_PROFIL_SERVICE}/profil/saveProfilInfos`,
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
        if(responseF.status != 201 && responseF.status != 200){
            res.status(responseF.status).json(responseF.data);
        }

        const responseS = await axios.post(`${process.env.LINK_PROFIL_SERVICE}/profil/updateSubscriber`,{
            connectedUser : req.body.connectedUser, 
            creator : req.body.creator
        });
        if(responseS.status != 201){
            res.status(responseS.status).json(responseS.data);
        }

        if(responseF.status == 201){ // code abo
            notificationController.createNotification(req.body.creator.id_authentication, "subscribe", req.body.connectedUser.pseudo, req.body.connectedUser.pathProfilPicture, req.body.connectedUser.id_authentication);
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

const createConv = async (req: any, res: any) => {
    try {

        const targetUserId = req.body.targetUser;
        const currentUserId =  req.decodeToken.id_authentication;
        const targetUserInfos = await axios.get(`${process.env.LINK_PROFIL_SERVICE}/profil/getProfilInfos`,
            {params: {id_authentication : targetUserId}});
            
        const currentUserInfos = await axios.get(`${process.env.LINK_PROFIL_SERVICE}/profil/getProfilInfos`,
            {params: {id_authentication : currentUserId}});
        
        const bodyToSend: any = {
            ...{targetUser: {
                id_authentication: targetUserId,
                at: targetUserInfos.data.at,
                pathProfilPicture: targetUserInfos.data.pp,
                pseudo: targetUserInfos.data.pseudo,
            },
            currentUser: {
                id_authentication: currentUserId,
                at: currentUserInfos.data.at,
                pathProfilPicture: currentUserInfos.data.pp,
                pseudo: currentUserInfos.data.pseudo,
            }}
        };

        const result = await axios.post(
            `${process.env.LINK_PROFIL_SERVICE}/profil/createConv`,
            bodyToSend,
            {
                headers: {
                    Authorization: req.headers.authorization,
                    'Content-Type': 'application/json',
                },
            }
        );
        res.status(200).json(result.data.conv);
    } catch (err: any) {
        console.error("Erreur dans createMessage:", err?.response?.data || err.message || err);
        res.status(500).json({
            error: err?.response?.data?.error || "Erreur serveur lors de la création de la conversation",
        });
    }
};

export default {getProfilInfos, saveProfilInfos, updateProfil, subscribe, getListSubscribers, createConv};

