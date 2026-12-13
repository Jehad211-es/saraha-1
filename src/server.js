import express from 'express';
import './comman/db/connection.js'
import mongoose from 'mongoose';
import { userRouter } from './app/user/user.route.js';
import { authRouter } from './app/auth/auth.route.js';
import { messageRouter } from './app/message/message.route.js';
const app =express();

app.use(express.json());

app.use('/api/auth',authRouter);
app.use('/api/user',userRouter);
app.use('/api/message',messageRouter);


const server =app.listen(3000,()=>{
    console.log("server running on port 3000")
}) 
 

const shutdown = async()=>{
    await mongoose.disconnect();
    server.close();
    process.exit(0);
}

process.on('SIGINT' ,shutdown);
process.on('SIGTERM',shutdown);