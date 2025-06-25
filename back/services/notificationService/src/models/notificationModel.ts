import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema({
  typeNotif: {
    type: String,
    required: true,
  },
  id_authentication: {
    type: Number,
    required: true,
  },
  nameNotif: {
    type: String
  },
  pathProfilPicture: {
    type: String
  },
  dateNotif: {
    type: Date,
    required: true,
  },
  id_reference: {
    type: Number
  },
});

// Crée le modèle
const NotificationM = mongoose.model("Notification", NotificationSchema);

export default NotificationM;