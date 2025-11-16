import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import profileRoutes from './routes/profileRoutes.js'
import eventRoutes from './routes/eventRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Routes 
app.use('/api/profiles', profileRoutes);
app.use('/api/events', eventRoutes)


// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK' });
  });
  

const server = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");
        app.listen(process.env.PORT, () => {
             console.log(`Server is running on port ${process.env.PORT}`)
        })
    }catch(err){
        console.log(err);
        process.exit(1); 
    }
}

server();