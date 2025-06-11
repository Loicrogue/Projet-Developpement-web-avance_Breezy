import userDB from "../models/user"

const createUser = async(req: any, res: any) => {
    try{
        await userDB.create({
            id_user: req.body.id_authentication,
            pathProfilePicture: null,
            pseudo: null,
            atPseudo: null,
            description: null,
            emplacement: null,
            birthday: null,
            language: null,
            theme: null
        });
        res.status(200).json("ok");
    }
    catch(err: any){
        res.status(500).json(err);
    }
}

const saveUserInfos = async(req: any, res: any) => {
    try{
        console.log("Saving user infos 222:", req.body);
        await userDB.update(
            {   pathProfilePicture: req.body.pp,
                pseudo: req.body.pseudo,
                atPseudo: req.body.at,
                description: req.body.bio,
                emplacement: req.body.adress,
                birthday: req.body.birthday, },                           // les champs à modifier
            { where: { id_user: req.body.id_authentication } }           // la condition (id ou autre)
            );
        res.status(200).json("ok");
    }
    catch(err: any){
        res.status(500).json(err);
    }
}

export default {createUser, saveUserInfos};