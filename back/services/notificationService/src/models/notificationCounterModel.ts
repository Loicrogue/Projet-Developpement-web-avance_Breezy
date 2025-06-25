import mongoose from "mongoose";

const NotificationCounterSchema = new mongoose.Schema({
  id_authentication: {
    type: Number,
    required: true,
  },
  numberNotif: {
    type: Number,
    required: true,
  },
});

// Crée le modèle
const NotificationCounter = mongoose.model("NotificationCounter", NotificationCounterSchema);

export default NotificationCounter;