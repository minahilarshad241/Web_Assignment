const Group = require('../models/Group');

const makeCode = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 30) + '-' + Math.floor(Math.random() * 9000 + 1000);

exports.getGroups = async (req, res) => {
  const groups = await Group.find().populate('createdBy', 'name email');
  res.json({ groups });
};

exports.createGroup = async (req, res) => {
  const { name, subject } = req.body;
  if (!name || !subject) {
    return res.status(400).json({ message: 'Group name and subject are required.' });
  }

  const code = makeCode(name);
  const group = await Group.create({
    name,
    subject,
    code,
    createdBy: req.user._id,
    joinedBy: [req.user._id],
  });

  res.status(201).json({ group });
};

exports.joinGroup = async (req, res) => {
  const { code } = req.body;
  if (!code) {
    return res.status(400).json({ message: 'Group code or name is required.' });
  }

  const group = await Group.findOne({
    $or: [{ code: code.trim().toLowerCase() }, { name: new RegExp(`^${code.trim()}$`, 'i') }],
  });

  if (!group) {
    return res.status(404).json({ message: 'Group not found.' });
  }

  if (group.joinedBy.includes(req.user._id)) {
    return res.status(400).json({ message: 'Already joined this group.' });
  }

  group.joinedBy.push(req.user._id);
  group.members = group.joinedBy.length;
  await group.save();

  res.json({ group });
};

exports.addNote = async (req, res) => {
  const { groupId, title, body } = req.body;
  if (!groupId || !title || !body) {
    return res.status(400).json({ message: 'Group, title, and body are required.' });
  }

  const group = await Group.findById(groupId);
  if (!group) return res.status(404).json({ message: 'Group not found.' });

  group.notes.push({ title, body });
  await group.save();

  res.json({ group });
};

exports.addChatMessage = async (req, res) => {
  const { groupId, text } = req.body;
  if (!groupId || !text) {
    return res.status(400).json({ message: 'Group and text are required.' });
  }

  const group = await Group.findById(groupId);
  if (!group) return res.status(404).json({ message: 'Group not found.' });

  group.chat.push({ author: req.user.name, text });
  await group.save();

  res.json({ group });
};

exports.getGroupById = async (req, res) => {
  const { id } = req.params;
  const group = await Group.findById(id);
  if (!group) return res.status(404).json({ message: 'Group not found.' });

  res.json({ group });
};
