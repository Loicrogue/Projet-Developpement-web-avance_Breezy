import mongoose from "mongoose";

export const linkedUserSchema = new mongoose.Schema({
    id_authentication: {
        type: Number,
        required: true
    },
    at: {
        type: String,
        required: true
    },
    profilPicture: {
        type: String,
        required: false
    },
    pseudo: {
        type: String,
        required: true
    },
}); 