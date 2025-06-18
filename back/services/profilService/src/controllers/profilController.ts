import Profil from "../models/profilModel";

const createProfil = async(req: any, res: any) => {
    try{
        const newTask = new Profil({
            id_user: req.body.id_authentication,
            nbSubcriber: 0,
            nbFollower: 0,
            followers: [],
            conversations: [],
            pseudo: '',
            atPseudo: '',
            description: '',
            pathProfilePicture: '',
            // birthday et tout useless
        });
        await newTask.save();
        console.log("Profil created successfully");
        res.status(201).send("Profil created");
    }
    catch(err: any){
        console.error("Error in createProfil:", err);
        res.status(500).json(err);
    }
}

const saveProfilInfos = async(req: any, res: any) => {
    try{
        const updateFields: any = {
            pathProfilePicture: req.body.pp,
            pseudo: req.body.pseudo,
            atPseudo: req.body.at,
            description: req.body.bio,
        };

        const updatedProfil = await Profil.findOneAndUpdate(
            { id_user: req.body.id_authentication }, // condition de recherche
            { $set: updateFields },                   // champs à modifier
            { new: true } // retourne le document mis à jour
        );

        if (!updatedProfil) {
            return res.status(404).json("Profil not found");
        }
        console.log("Profil updated successfully");
        res.status(200).json("ok");
    }
    catch(err: any){
        console.error("Error in saveProfileInfos:", err);
        res.status(500).json(err);
    }
}

const getProfilInfos = async(req: any, res: any) => {
    try{
        const profil : any = await Profil.findOne({ id_user: req.query.id_authentication });
        if (!profil) {
            return res.status(404).json("Profil not found");
        }
        res.status(200).json({
            pseudo: profil.pseudo,
            at: profil.atPseudo,
            bio: profil.description,
            pp: profil.pathProfilePicture,
            nbSubcriber: profil.nbSubcriber,
            nbFollower: profil.nbFollower,
            followers: profil.followers,
            conversations: profil.conversations
        });
    }catch(err: any){
        console.error("Error in getProfilInfos:", err);
        res.status(500).json(err);
    }
}

const updateProfil = async(req: any, res: any) => {
    try{
        
        const updateFields: any = {
            pathProfilePicture: req.body.pp,
            pseudo: req.body.pseudo,
            atPseudo: req.body.at,
            description: req.body.bio,
        };

        const profil : any = await Profil.findOneAndUpdate(
            { id_user: req.body.id_authentication }, // condition de recherche
            { $set: updateFields },                   // champs à modifier
            { new: true } // retourne le document mis à jour);
        );
        if (!profil) {
            return res.status(404).json("Profil not found");
        }
        
        res.status(200).json({
            pseudo: profil.pseudo,
            at: profil.atPseudo,
            bio: profil.description,
            pp: profil.pathProfilePicture,
        });
    }catch(err: any){
        console.error("Error in getProfilInfos:", err);
        res.status(500).json(err);
    }
}

export default {createProfil, saveProfilInfos, getProfilInfos, updateProfil};