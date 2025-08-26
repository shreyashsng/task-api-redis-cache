import prisma from '../config/db.js';
import redis from '../config/redis.js';

export const getTasks = async(req,res)=>{
    const tasks = await prisma.task.findMany({where: {userId:req.user.id}});
    await redis.setEx(`tasks:${req.user.id}`, 60, JSON.stringify(tasks));
    res.json(tasks);
};

export const createTask = async(req,res)=>{
    const task = await prisma.task.create({
        data: {...req.body, userId: req.user.id},
    });
    await redis.del(`tasks:${req.user.id}`);
    res.status(201).json(task);
};
