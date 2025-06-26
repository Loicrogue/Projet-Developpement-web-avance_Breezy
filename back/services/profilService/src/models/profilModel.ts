import mongoose from "mongoose";
import {linkedUserSchema} from "./linkedUserSchema"

const MessageSchema = new mongoose.Schema({
    id_conversation: {
        type: String,
        required: true
    },
    lastMessage: {
        type: String,
        required: false
    },
    seen: {
        type: Boolean,
        required: false
    },
    targetUser: {
        type: linkedUserSchema,
        required: false
    },
    ppTargetUser: {
        type: String,
        required: false
    }
}); 

const ProfilSchema = new mongoose.Schema({
    id_authentication: {
        type: Number,
        required: true
    },
    nbSubcriber: {
        type: Number,
        required: true
    },
    nbFollower: {
        type: Number,
        required: true
    },
    followers: {
        type: [linkedUserSchema],
        required: true
    },
    conversations: {
        type: [MessageSchema],
        required: true
    },
    pseudo: {
        type: String,
        required: false
    },
    atPseudo: {
        type: String,
        required: false
    },
    descriptionU: {
        type: String,
        required: false
    },
    pathProfilPicture: {
        type: String,
        required: false
    },
    emplacement: {
        type: String,
        required: false
    },
    //birthday: {
    //    type: Date,
    //    required: false
    //}
});

const Profil = mongoose.model('Profil', ProfilSchema);

export default Profil;