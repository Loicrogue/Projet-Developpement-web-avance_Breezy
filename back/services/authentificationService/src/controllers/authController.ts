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
            res.status(200).json({accessToken: accessToken});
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
            accessToken: accessToken, refreshToken: newRefreshToken.token, id_authentication: user.id_authentication
        });
    } catch (err: any) {
        res.status(500).json(err);
    }
};


const login = async(req: any, res: any) => {
    try{
        const mail: string = req.body.mail;
        const password: string = req.body.password;

        const userDb = await AuthDB.findOne({
            where: {
                mail: mail
            }
        });
        if(!userDb) return res.status(401).json({error: `unknowned user`});

        if(await bcrypt.compare(password, userDb.password)){
            const user: AuthType = {id_authentication: userDb.id_authentication, userRight: userDb.userRight, mail: mail};

            const accessToken: string = generateAccessToken(user);
            const refreshToken: string = generateRefreshToken(user);

            const newRefreshToken = await RefreshTokenDB.create({
                token: refreshToken
            });

            res.status(200).json({accessToken: accessToken, refreshToken: newRefreshToken.token});
        }
        else{
            res.status(401).json({error: `uncorrect password`});
        }
    }
    catch(err: any){
        res.status(500).json(err);
    }
};

const isCorrectToken = ((req:any, res:any, next:any) => {
    const authHeader:string = req.headers['authorization'];
    if(authHeader == null) return res.status(401).json({error: `authHeader missing`});
    const token:string|undefined = authHeader && authHeader.split(' ')[1];
    if(token == null) return res.status(401).json({error: `token missing`});

    jwt.verify(token, process.env.ACCES_TOKEN_SECRET, (err: any, user: string) => {
        if(err) return res.status(403).json({error: `${err}`});
        res.status(200).json({message: true});
    })
});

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

const getDecodeUserByToken = (req: any, res: any) => {
    try{
        const authHeader:string = req.headers['authorization'];   
        if(authHeader == null) return res.status(401).json({error: `authHeader missing`});
        const token:string|undefined = authHeader && authHeader.split(' ')[1];
        if(token == null) return res.status(401).json({error: `token missing`});
        const decodeJWT:any = jwt.decode(token)
        res.status(200).json({decodeJWT});
    }
    catch(err: any){
        res.status(500).json(err);
    } 
}

export default {refreshToken, register, login, logout, isCorrectToken, getDecodeUserByToken}