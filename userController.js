const bcrypt = require('bcrypt');
const User = require('../models/User');

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  bio: user.bio,
  university: user.university,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

exports.getUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json({ users });
};

exports.getUserById = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id).select('-password');
  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }
  res.json({ user });
};

exports.createUser = async (req, res) => {
  const { name, email, password, bio = '', university = '' } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
  if (existingUser) {
    return res.status(409).json({ message: 'Email is already registered.' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    bio,
    university,
  });

  res.status(201).json({ user: sanitizeUser(user) });
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, password, bio, university } = req.body;
  const user = await User.findById(id);

  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  if (email && email.toLowerCase().trim() !== user.email) {
    const duplicate = await User.findOne({ email: email.toLowerCase().trim() });
    if (duplicate) {
      return res.status(409).json({ message: 'Email is already in use.' });
    }
    user.email = email.toLowerCase().trim();
  }

  user.name = name || user.name;
  user.bio = bio !== undefined ? bio : user.bio;
  user.university = university !== undefined ? university : user.university;

  if (password) {
    user.password = await bcrypt.hash(password, 10);
  }

  await user.save();
  res.json({ user: sanitizeUser(user) });
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }
  res.json({ message: 'User deleted successfully.' });
};
