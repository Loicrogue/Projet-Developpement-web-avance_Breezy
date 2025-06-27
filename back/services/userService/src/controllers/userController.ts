import userDB from "../models/user";
import { Op, literal } from "sequelize";

const createUser = async(req: any, res: any) => {
    try{

        await userDB.create({
            id_authentication: req.body.id_authentication,
            pathProfilPicture: null,
            pseudo: null,
            atPseudo: null,
            descriptionU: null,
            emplacement: null,
            birthday: null,
            languageU: null,
            theme: null,
        });
        
        res.status(200).json("ok");
    }
    catch(err: any){
        console.log(err);
        res.status(500).json(err);
    }
}



const updateUser = async (req: any, res: any) => {
    console.log("req", req.body)
  try {
    const { id_authentication, pseudo } = req.body;

    const profil = await userDB.findOne({ where: { id_authentication } });

    if (!profil) {
      return res.status(404).json("Profil not found");
    }

    await profil.update({ pseudo });

    res.status(200).json("ok");
  } catch (err) {
    console.error("Error in updateUser:", err);
    res.status(500).json(err);
  }
};

const saveUserInfos = async(req: any, res: any) => {
    try{
        await userDB.update(
            {   pathProfilPicture: req.body.fileName,
                pseudo: req.body.pseudo,
                atPseudo: req.body.at,
                descriptionU: req.body.bio,
                emplacement: req.body.adress,
                //birthday: birthdayFormatted, 
                },                           // les champs à modifier
            { where: { id_authentication: req.body.id_authentication } }           // la condition (id ou autre)
            );

        res.status(200).json("ok");
    }
    catch(err: any){
        console.error("Error in saveUserInfos:", err);
        res.status(500).json(err);
    }
}

const checkIfFirstLogin = async(req: any, res: any) => {
    try{
        const user = await userDB.findOne({
            where: { id_authentication: req.query.id_authentication }
        });
        
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const fieldsToCheck = [
            user.pathProfilPicture,
            user.pseudo,
            user.atPseudo,
            user.descriptionU,
            user.emplacement,
            user.birthday
        ];

        let newUser = false;
        if(fieldsToCheck[2]=== null){
            newUser = true;
        }

        res.status(200).json({ isFirstLogin: newUser });
    }
    catch(err: any){
        res.status(500).json(err);
    }
}

const getUserById = async(req: any, res: any) => {
    try{
        const profil : any =  await userDB.findOne({
            where: { id_authentication: req.query.id_authentication }
        });

        if (!profil) {
            return res.status(404).json("user not found");
        }
        res.status(200).json({
            pseudo: profil.pseudo,
            at: profil.atPseudo,
            pp: profil.pathProfilPicture
        });
    }catch(err: any){
        console.error("Error in getUserById:", err);
        res.status(500).json(err);
    }
}
const searchUsers = async(req: any, res: any) => {
    try{
        const search = req.query.query;
        
        const users = await userDB.findAll({
            attributes: [
                ['id_authentication', 'id'],
                [literal(`'@' + atPseudo`), 'name'] ,
                [literal(`'user'`), 'type']
            ],
            where: {
                [Op.or]: [
                { pseudo: { [Op.like]: `%${search}%` } },
                { atPseudo: { [Op.like]: `%${search}%` } }
                ]
            },
            raw:true,
            limit: 6
        });
        console.log('............;', users);
        res.status(200).json({result : users});
    }
    catch(err: any){
        res.status(500).json(err);
    }
}

export default {createUser, saveUserInfos, checkIfFirstLogin, getUserById, searchUsers, updateUser};