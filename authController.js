const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'secret-key', {
    expiresIn: '7d',
  });
};

exports.signup = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    return res.status(409).json({ message: 'Email is already registered.' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email: email.toLowerCase().trim(), password: hashedPassword });

  const token = generateToken(user._id);
  res.status(201).json({
    user: { id: user._id, name: user.name, email: user.email, bio: user.bio, university: user.university },
    token,
  });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const token = generateToken(user._id);
  res.json({
    user: { id: user._id, name: user.name, email: user.email, bio: user.bio, university: user.university },
    token,
  });
};

exports.getProfile = async (req, res) => {
  res.json({ user: req.user });
};

exports.updateProfile = async (req, res) => {
  const { name, email, bio, university } = req.body;
  const user = req.user;

  if (email && email.toLowerCase().trim() !== user.email) {
    const duplicate = await User.findOne({ email: email.toLowerCase().trim() });
    if (duplicate) {
      return res.status(409).json({ message: 'Email is already in use.' });
    }
  }

  user.name = name || user.name;
  user.email = email ? email.toLowerCase().trim() : user.email;
  user.bio = bio || user.bio;
  user.university = university || user.university;

  await user.save();
  res.json({ user: { id: user._id, name: user.name, email: user.email, bio: user.bio, university: user.university } });
};
