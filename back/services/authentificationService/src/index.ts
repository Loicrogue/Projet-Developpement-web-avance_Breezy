import express from "express";
import http from "http";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import sequelize from "./database/connection";
import T_auth from "./models/auth";
import T_refreshToken from "./models/refreshToken";
import morgan from "morgan";


const app = express();

app.use(cors({
    credentials: true
}));
app.use(morgan('combined'));
app.use(compression());
app.use(cookieParser());
app.use(bodyParser.json());

T_auth.initialize(sequelize);
T_refreshToken.initialize(sequelize);

app.use('/auth', authRoutes);


async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log("Connexion réussie à la base de données.");

    const server = http.createServer(app);
    server.listen(8080, () => {
        console.log('server running on http://localhost:8080')
    });

  } catch (error) {
    console.error("Erreur de connexion :", error);
  }
}

testConnection();