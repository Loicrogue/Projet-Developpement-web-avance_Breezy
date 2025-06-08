import userDB from "../models/user"

const createUser = async(req: any, res: any) => {
    try{
        await userDB.create({
            id_user: req.body.id_authentication,
            pathProfilePicture: null,
            pseudo: null,
            atPseudo: null,
            descriptionU: null,
            emplacement: null,
            birthday: null,
            languageU: null,
            theme: null
        });
        res.status(200).json("ok");
    }
    catch(err: any){
        res.status(500).json(err);
    }
}


export default {createUser};