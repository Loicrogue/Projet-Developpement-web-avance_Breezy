import express from "express";
import http from "http";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import profilRoutes from "./routes/postRoutes";
import morgan from "morgan";

dotenv.config();

const app = express();

app.use(cors({
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined'));
app.use(compression());
app.use(cookieParser());
app.use(bodyParser.json());

app.use('/post', profilRoutes);

const server = http.createServer(app);

const MONGO_URL = `mongodb://${process.env.MONGO_INITDB_ROOT_USERNAME}:${process.env.MONGO_INITDB_ROOT_USERNAME}@${process.env.MONGO_INITDB_ROOT_ACCES}/${process.env.MONGO_INITDB_ROOT_NAME}?authSource=admin`

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("connected to mongoose");

        server.listen(8083, () => {
            console.log('server running on http://localhost:8083')
        }) 
    })
    .catch((err: any) => {
        console.log(err); 
    })