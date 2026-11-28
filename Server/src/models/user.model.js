import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: [true,"Account with this username already exists"]
  },
  email: {
    type: String,
    required: true,
    unique: [true,"Account with this email already exists"]
  },
  password: {
    type: String,
    required: true
  } 
});

const userModel = mongoose.model('users', userSchema);
export default userModel;