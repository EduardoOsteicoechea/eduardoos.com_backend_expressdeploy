// ./Backend/src/models/User.ts
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }
});

// If the collection doesn't exist, Mongoose will create it automatically
export const User = mongoose.model('User', userSchema);