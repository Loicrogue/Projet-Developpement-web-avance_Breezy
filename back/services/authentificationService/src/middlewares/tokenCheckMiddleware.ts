import jwt from 'jsonwebtoken';

const authenticateToken = ((req:any, res:any, next:any) => {
    const authHeader:string = req.headers['authorization'];
    if(authHeader == null) return res.status(401).json({error: `authHeader missing`});
    const token:string|undefined = authHeader && authHeader.split(' ')[1];
    if(token == null) return res.status(401).json({error: `token missing`});

    jwt.verify(token, process.env.ACCES_TOKEN_SECRET, (err: any, user: string) => {
        if(err) return res.status(403).json({error: `${err}`});
        req.user = user;
        next();
    })
});

export default authenticateToken