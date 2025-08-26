import dotenv from "dotenv";
dotenv.config();
import bodyParser from 'body-parser';
import express from 'express';
import taskRoutes from "./routes/tasks.js"; 
import userRoutes from "./routes/users.js";

const app = express();
app.use(bodyParser.json());

//uptime monitoring endpoint
app.get('/health', (req,res)=>{
    res.send('OK');
})
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`Server running on ${PORT}`));

export default app;