import mongoose from "mongoose";
import { linkedUserSchema } from "./linkedUserSchema";


const SubscriberSchema = new mongoose.Schema({
    id_authentication: {
        type: Number,
        required: true
    },
    subscribers: {
        type: [linkedUserSchema],
        required: false
    },
}); 

const Subscriber = mongoose.model('Subscriber', SubscriberSchema);

export default Subscriber;