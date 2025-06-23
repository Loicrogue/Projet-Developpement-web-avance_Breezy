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
            descriptionU: '',
            pathProfilPicture: '',
            // birthday et tout useless
        });
        await newTask.save();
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
            pathProfilPicture: req.body.fileName,
            pseudo: req.body.pseudo,
            atPseudo: req.body.at,
            descriptionU: req.body.bio,
        };

        const updatedProfil = await Profil.findOneAndUpdate(
            { id_user: req.body.id_authentication }, // condition de recherche
            { $set: updateFields },                   // champs à modifier
            { new: true } // retourne le document mis à jour
        );

        if (!updatedProfil) {
            return res.status(404).json("Profil not found");
        }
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
            bio: profil.descriptionU,
            pp: profil.pathProfilPicture,
            nbSubcriber: profil.nbSubcriber,
            nbFollower: profil.nbFollower,
            followers: profil.followers,
            conversations: profil.conversations
        });
    }catch(err: any){
        console.log(err);
        console.error("Error in getProfilInfos:", err);
        res.status(500).json(err);
    }
}

const updateProfil = async(req: any, res: any) => {
    try{
        
        const updateFields: any = {
            pathProfilPicture: req.body.pp,
            pseudo: req.body.pseudo,
            atPseudo: req.body.at,
            descriptionU: req.body.bio,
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
            bio: profil.descriptionU,
            pp: profil.pathProfilPicture,
        });
    }catch(err: any){
        console.error("Error in getProfilInfos:", err);
        res.status(500).json(err);
    }
}

const createConv = async(req: any, res: any) => {

    const updateProfilWithConv = async (user1Id: number, user2: any): Promise<any> => {
        try {
            const profil = await Profil.findOne({ id_user: user1Id });

            if (!profil) {
                console.warn(`Profil ${user1Id} non trouvé`);
                return false;
            }

            const convs = profil.conversations;
            const newConv = {
                lastMessage: '',
                seen: false,
                targetUser: {
                    id_user: user2.id_user,
                    at: user2.at,
                    profilPicture: user2.profilPicture,
                    pseudo: user2.pseudo
                }
            }
            
            convs.push(newConv);
            
            const updatedProfil = await Profil.findOneAndUpdate(
                { id_user: user1Id },
                { $set: { conversations: convs } },
                { new: true }
            );

            const added : any = await Profil.findOne({ id_user: user1Id });
            
            return added.conversations;

        } catch (err) {
            console.error("Erreur updateProfilWithConv :", err);
            return false;
        }
    };

    const ok1 : [] = await updateProfilWithConv(req.body.targetUser.id_user, req.body.currentUser);
    const ok2 : [] = await updateProfilWithConv(req.body.currentUser.id_user, req.body.targetUser);

    if (!ok1 || !ok2) {
        res.status(500).json({ error: "Erreur lors de la mise à jour des profils" });
    }
    res.status(200).json({conv : ok2[ok2.length-1]});
}

export default {createProfil, saveProfilInfos, getProfilInfos, updateProfil, createConv};