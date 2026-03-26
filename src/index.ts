// ./Backend/src/index.ts
import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {User} from "./models/User"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET: Fetch all users from MongoDB
app.get('/api/users', async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    // Map _id to id to match the frontend expectations
    const formattedUsers = users.map(u => ({ id: u._id, name: u.name }));
    res.json(formattedUsers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// POST: Add a new user to MongoDB
app.post('/api/users', async (req: Request, res: Response) => {
  try {
    const newUser = new User({ name: req.body.name });
    await newUser.save();
    res.status(201).json({ id: newUser._id, name: newUser.name });
  } catch (error) {
    res.status(400).json({ error: 'Failed to create user' });
  }
});

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('FATAL ERROR: MONGODB_URI is not defined.');
  process.exit(1);
}

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB Atlas');
    app.listen(PORT, () => {
      console.log(`🚀 Backend running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Could not connect to MongoDB:', err);
  });