import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { clerkMiddleware, requireAuth } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js';
import connectCloudinary from './configs/cloudinary.js';
import userRouter from './routes/userRoutes.js';

import mongoose from "mongoose";
import subscribeRouter from "./routes/subscribeRoutes.js";

const app = express()

//connect cloudinary for image upload 
await connectCloudinary()

app.use(cors())
app.use(express.json())
//initialize clerk middleware 
app.use(clerkMiddleware())

app.get('/', (req, res)=>res.send('Server is Live!'))

// Use subscribe route
app.use("/api/subscribe", subscribeRouter);

app.use(requireAuth())

// protected route example 
app.use('/api/ai', aiRouter)
app.use('/api/user', userRouter)

const PORT = process.env.PORT || 3000;

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.error("MongoDB connection error:", err));


app.listen(PORT, ()=>{
    console.log('Server is running on port', PORT);
})