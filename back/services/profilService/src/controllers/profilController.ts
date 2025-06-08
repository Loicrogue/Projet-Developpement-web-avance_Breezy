import Profil from "../models/profilModel";

const createProfil = async(req: any, res: any) => {
    try{
        console.log("sdfsdfsdfsdfsd")
        const newTask = new Profil({
            id_user: req.body.id_authentication,
            nbSubcriber: 0,
            nbFollower: 0,
            followers: [],
            conversations: []
        });
        await newTask.save();
        res.status(201).send("Profil created");
    }
    catch(err: any){
        res.status(500).json(err);
    }
}

export default {createProfil};