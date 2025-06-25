import express from "express";
import http from "http";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import postRoutes from "./routes/postRoutes";
import profilRoutes from "./routes/profilRoutes";
import messageRoutes from "./routes/messageRoutes";
import notificationRoutes from "./routes/notificationRoutes"
import morgan from "morgan";
import path from "path";

const app = express();

app.use('/static', express.static(path.join(__dirname, '..', 'public')));

app.use(cors({
    credentials: true
}));
app.use(morgan('combined'));
app.use(compression());
app.use(cookieParser());
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/post', postRoutes);
app.use('/profil', profilRoutes);
app.use('/message', messageRoutes);
app.use('/notification', notificationRoutes);

const server = http.createServer(app);
server.listen(8071, () => {
    console.log('server running on http://localhost:8071')
});