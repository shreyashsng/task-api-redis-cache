import prisma from '../config/db.js';
import {hashPassword, comparePassword} from '../utils/hash.js';
import { generateToken } from '../utils/jwt.js';


export const register = async(req,res)=>{
    const {email, password} = req.body;
    const hashed = await hashPassword(password);
    const user = await prisma.user.create({
        data:{email, password:hashed}
    });
    res.status(201).json({id:user.id, email: user.email});
};

export const login = async(req,res)=>{
    const {email, password} = req.body;
    const user = await prisma.user.findUnique({where: {email}});
    if(!user || !(await comparePassword(password, user.password))){
        return res.status(401).json({error:"Invalid credentials"});
    }
    res.json({token: generateToken(user)});
};