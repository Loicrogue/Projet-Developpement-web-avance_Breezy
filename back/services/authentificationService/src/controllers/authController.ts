import jwt from 'jsonwebtoken';
import dotenv from "dotenv";
import AuthType from "../types/authType";
import bcrypt from "bcrypt";
import AuthDB from "../models/auth";
import RefreshTokenDB from '../models/refreshToken';
dotenv.config();

const generateAccessToken = (user: AuthType) => {
    try{
        return jwt.sign(user, process.env.ACCES_TOKEN_SECRET, {expiresIn: '15min'});
    }
    catch(err: any){
        console.error(err);
    }
};

const generateRefreshToken = (user: AuthType) => {
    try{
        return jwt.sign(user, process.env.REFRESH_TOKEN_SECRET, {expiresIn: '1day'});
    }
    catch(err: any){
        console.error(err);
    }
};

const testRoute = (req: any, res: any) => {
    try{
        res.send(req.user.mail + ' ' +req.user.password);
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

const refreshToken = async(req: any, res: any) => {
    try{
        const refreshToken = req.body.token;
        
        if(refreshToken == null) return res.status(401).json({error: `refreshToken missing`});
    
        const tokenDB = await RefreshTokenDB.findOne({
            where: {
                token: refreshToken,
            },
        });

        if(!tokenDB) return res.status(403).json({error: `refreshToken unsaved`});

        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err:any, user:AuthType) => {
            if(err) return res.status(403).json({error: `${err}`});
            const accessToken = generateAccessToken({id_authentication: user.id_authentication, userRight: user.userRight, mail: user.mail});
            res.json({accesToken: accessToken});
        });
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

const register = async (req: any, res: any) => {
    try {
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(req.body.password, salt);

        const userDb = await AuthDB.findOne({
            where: { mail: req.body.mail },
        });

        if (userDb) return res.status(409).json({ error: "Email already used" });
        
        const newUser = await AuthDB.create({
            userRight: 1,
            mail: req.body.mail,
            password: hashedPassword,
        });

        const user = {
            id_authentication: newUser.id_authentication,
            userRight: newUser.userRight,
            mail: newUser.mail,
        };

        const accessToken: string = generateAccessToken(user);
        const refreshToken: string = generateRefreshToken(user);

        const newRefreshToken = await RefreshTokenDB.create({
            token: refreshToken,
        });

        res.status(200).json({
            accessToken: accessToken, refreshToken: newRefreshToken.token,
        });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
};


const login = async(req: any, res: any) => {
    try{
        const mail: string = req.body.mail;
        const password: string = req.body.password;

        if(!mail || !password) return res.status(401).json({error: `missing datas`});

        const userDb = await AuthDB.findOne({
            where: {
                mail: mail
            }
        });
        if(!userDb) return res.status(401).json({error: `unknowned user`});

        if(await bcrypt.compare(password, userDb.password)){
            const user: AuthType = {id_authentication: undefined, userRight: undefined, mail: mail};

            const accessToken: string = generateAccessToken(user);
            const refreshToken: string = generateRefreshToken(user);

            const newRefreshToken = await RefreshTokenDB.create({
                token: refreshToken
            });

            res.status(200).json({accesToken: accessToken, refreshToken: newRefreshToken.token});
        }
        else{
            res.status(401).json({error: `uncorrect password`});
        }
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

const logout = async (req: any, res: any) => {
    try{
        await RefreshTokenDB.destroy({
            where: {
                token: req.body.token, 
            }
        });
        res.status(204).json('ok')
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

export default {testRoute, refreshToken, register, login, logout}