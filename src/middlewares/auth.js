import {verifyToken} from '../utils/jwt.js';

export const authMiddleware = (req,res,next)=>{
    console.log("Auth Header:", req.headers.authorization);
    const token = req.headers.authorization?.split(" ")[1];
    if(!token) return res.status(401).json({error:"No token provided"});

    try {
        req.user = verifyToken(token);
        next();
    } catch (error) {
        res.status(403).json({error:"Invalid Token"});
    }
};