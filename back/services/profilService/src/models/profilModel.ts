import mongoose from "mongoose";

const linkedUserSchema = new mongoose.Schema({
    id_user: {
        type: Number,
        required: true
    },
    at: {
        type: String,
        required: true
    },
    profilePicture: {
        type: String,
        required: false
    },
    pseudo: {
        type: String,
        required: true
    },
}); 

const conversationSchema = new mongoose.Schema({
    lastMessage: {
        type: String,
        required: false
    },
    seen: {
        type: Boolean,
        required: false
    },
    Messager: {
        type: linkedUserSchema,
        required: false
    },
}); 

const ProfilSchema = new mongoose.Schema({
    id_user: {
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
        type: [conversationSchema],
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
    description: {
        type: String,
        required: false
    },
    pathProfilePicture: {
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