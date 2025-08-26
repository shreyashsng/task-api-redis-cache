import redis from '../config/redis.js';

export const cache = async(req,res,next)=>{
    const key = `tasks:$req.user.id`;
    const data = await redis.get(key);
    if(data) return res.json(JSON.parse(data));
    next();
}