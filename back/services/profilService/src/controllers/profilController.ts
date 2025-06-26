import {LinkedUserType} from "types/linkedUserType";
import Profil from "../models/profilModel";
import Subscriber from "../models/subscriberModel";
import {v4 as uuidv4} from 'uuid';

const createProfil = async (req: any, res: any) => {
    try {
        const newTask = new Profil({
            id_authentication: req.body.id_authentication,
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
    } catch (err: any) {
        console.error("Error in createProfil:", err);
        res.status(500).json(err);
    }
}

const saveProfilInfos = async (req: any, res: any) => {
    try {
        const updateFields: any = {
            pathProfilPicture: req.body.fileName ? req.body.fileName : "no-pp.jpg",
            pseudo: req.body.pseudo,
            atPseudo: req.body.at,
            descriptionU: req.body.bio,
        };

        const profil = await Profil.findOneAndUpdate(
            {id_authentication: req.body.id_authentication}, // condition de recherche
            {$set: updateFields},                   // champs à modifier
            {new: true} // retourne le document mis à jour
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
    } catch (err: any) {
        console.error("Error in saveProfileInfos:", err);
        res.status(500).json(err);
    }
}

const getProfilInfos = async (req: any, res: any) => {
    try {
        const profil: any = await Profil.findOne({id_authentication: req.query.id_authentication});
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
    } catch (err: any) {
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
            brithdayU: req.body.birthday
        };

        const profil : any = await Profil.findOneAndUpdate(
            { id_authentication: req.body.id_authentication },
            { $set: updateFields },
            { new: true }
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

const createConv = async (req: any, res: any) => {
    const saveProfilInfosWithConv = async (user1Id: number, user2: any, idConversation: string, seen: boolean): Promise<any> => {
        try {
            const profil = await Profil.findOne({id_authentication: user1Id});

            if (!profil) {
                console.warn(`Profil ${user1Id} non trouvé`);
                return false;
            }

            const convs = profil.conversations;
            const newConv = {
                id_conversation: idConversation,
                lastMessage: '',
                seen: seen,
                targetUser: {
                    id_authentication: user2.id_authentication,
                    at: user2.at,
                    pathProfilPicture: user2.pathProfilPicture,
                    pseudo: user2.pseudo
                }
            }

            convs.push(newConv);

            const updatedProfil = await Profil.findOneAndUpdate(
                {id_authentication: user1Id},
                {$set: {conversations: convs}},
                {new: true}
            );

            const added: any = await Profil.findOne({id_authentication: user1Id});

            return added.conversations;

        } catch (err) {
            console.error("Erreur saveProfilInfosWithConv :", err);
            return false;
        }
    };

    const idConv: string = uuidv4();

    let ok1: [] = [];
    let ok2: [] = [];

    if (req.body.targetUser.id_authentication == req.body.currentUser.id_authentication) {
        ok1 = await saveProfilInfosWithConv(req.body.targetUser.id_authentication, req.body.currentUser, idConv, false);
    } else {
        ok1 = await saveProfilInfosWithConv(req.body.targetUser.id_authentication, req.body.currentUser, idConv, false);
        ok2 = await saveProfilInfosWithConv(req.body.currentUser.id_authentication, req.body.targetUser, idConv, true);
    }

    if (!ok1 || !ok2) {
        res.status(500).json({error: "Erreur lors de la mise à jour des profils"});
    }
    res.status(200).json({conv: ok2[ok2.length - 1]});
}

const updateFollower = async (req: any, res: any) => {
    console.log("updateFollower")
    try {
        const profil = await Profil.findOne({id_authentication: req.body.creator.id_authentication});
        if (!profil) throw new Error("Profil non trouvé");
        console.log("ICI 1");

        const profilSub = await Profil.findOne({id_authentication: req.body.connectedUser.id_authentication});
        if (!profilSub) throw new Error("Profil Sub non trouvé");
        console.log("ICI 2");

        const alreadySub = profil.followers.some((f: any) => f.id_authentication === req.body.connectedUser.id_authentication);

        console.log("ICI 3");


        if (alreadySub) {
            profil.followers.pull({id_authentication: req.body.connectedUser.id_authentication});

            console.log("ICI 4");


            profil.nbFollower = Math.max(0, profil.nbFollower - 1);

            console.log("ICI 5");


            await profil.save();

            console.log("ICI 6");

            profilSub.nbSubcriber = Math.max(0, profilSub.nbSubcriber - 1);

            console.log("ICI 7");

            console.log("profilSub", profilSub)

            await profilSub.save();

            console.log("ICI 8");

            return res.status(200).json("Désabonné avec succès");
        } else {
            const newFollower: LinkedUserType = {
                id_authentication: req.body.connectedUser.id_authentication,
                at: req.body.connectedUser.at,
                pathProfilPicture: req.body.connectedUser.pathProfilPicture,
                pseudo: req.body.connectedUser.pseudo
            };

            profil.followers.push(newFollower);
            profil.nbFollower += 1;
            await profil.save();

            profilSub.nbSubcriber += 1;
            await profilSub.save();
            return res.status(201).json("Abonné avec succès");
        }
    } catch (err: any) {
        console.error("Error in updateFollower:", err);
        res.status(500).json("Erreur interne");
    }
};

const updateSubscriber = async (req: any, res: any) => {
    try {
        console.log("updateSubscriber", req.body);
        let subscribe = await Subscriber.findOne({id_authentication: req.body.connectedUser.id_authentication});
        if (!subscribe) {
            subscribe = new Subscriber({
                id_authentication: req.body.connectedUser.id_authentication,
                subscribers: [],
            });
            await subscribe.save();
        }

        const alreadySub = subscribe.subscribers.some((f: any) => f.id_authentication === req.body.creator.id_authentication);

        if (alreadySub) {
            subscribe.subscribers.pull({id_authentication: req.body.creator.id_authentication});
            await subscribe.save();
        } else {
            const newSubscriber: LinkedUserType = {
                id_authentication: req.body.creator.id_authentication,
                at: req.body.creator.at,
                pathProfilPicture: req.body.creator.pathProfilPicture,
                pseudo: req.body.creator.pseudo
            }

            subscribe.subscribers.push(newSubscriber);
            await subscribe.save();
        }

        res.status(201).send("ok");
    } catch (err: any) {
        console.error("Error in updateSubscriber:", err);
        res.status(500).json(err);
    }
}

const getListSubscribers = async (req: any, res: any) => {
    try {
        const subscribers: any = await Subscriber.findOne({id_authentication: req.query.id_authentication});
        if (!subscribers) {
            return res.status(200).json(null);
        }
        res.status(200).json({
            subscribers
        });
    } catch (err: any) {
        console.error("Error in getListSubscribers:", err);
        res.status(500).json(err);
    }
}

const toggleView = async (req: any, res: any) => {
    try {
        console.log("toggleView")
        const targetUser = req.body.targetUserId;
        const convId = req.body.convId;
        const view = req.body.view;

        const profil = await Profil.findOne({id_authentication: targetUser});

        const index = profil.conversations.findIndex(
            (c) => c.id_conversation === req.body.convId
        );

        const tagretConv = profil.conversations[index]


        
        const updatedProfil = await Profil.findOneAndUpdate(
            { id_authentication: targetUser, "conversations.id_conversation": convId },
            { $set: { "conversations.$.seen": view } },
            { new: true }
        );

        res.status(200).json(updatedProfil);
    } catch (err) {
        console.error("Erreur saveProfilInfosWithConv :", err);
        res.status(500).json(err);
    }
};

export default {
    createProfil,
    saveProfilInfos,
    getProfilInfos,
    updateProfil,
    updateFollower,
    updateSubscriber,
    getListSubscribers,
    createConv,
    toggleView
};

