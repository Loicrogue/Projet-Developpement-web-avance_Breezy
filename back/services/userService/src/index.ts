import express from "express";
import http from "http";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";
import userRoutes from "./routes/userRoutes";
import sequelize from "./database/connection";
import T_user from "./models/user";
import morgan from "morgan";


const app = express();

app.use(cors({
    credentials: true
}));
app.use(morgan('combined'));
app.use(compression());
app.use(cookieParser());
app.use(bodyParser.json());

T_user.initialize(sequelize);

app.use('/user', userRoutes);


async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log("Connexion réussie à la base de données.");

    const server = http.createServer(app);
    server.listen(8081, () => {
        console.log('server running on http://localhost:8081')
    });

  } catch (error) {
    console.error("Erreur de connexion :", error);
  }
}

testConnection();