import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { default as User } from '../models/userModel.js';
import { ApiError } from '../util/ApiError.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET_KEY, { expiresIn: '40d' });
};

export const registerUser = async ({ name, email, password, role, profilePic }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(400, 'Email already in use');
  }

  const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10));

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || "User",
    profilePic: profilePic || '',
    isVerified: true,
  });

  const token = generateToken(newUser._id);

  return {
    token,
    user: {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      profilePic: newUser.profilePic
    },
    message: 'User registered successfully'
  };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(400, 'Invalid credentials');
  }

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    throw new ApiError(400, 'Invalid credentials');
  }
  const token = generateToken(user._id);

  const userRes = user.toObject();
  delete userRes.password;

  return { token, user: userRes };
};

export const logoutUser = async () => {
  return true;
};

