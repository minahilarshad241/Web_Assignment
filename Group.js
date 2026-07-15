const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title: String,
  body: String,
});

const chatSchema = new mongoose.Schema({
  author: String,
  text: String,
}, { timestamps: true });

const quizSchema = new mongoose.Schema({
  q: String,
  options: [String],
  answer: Number,
});

const groupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    members: { type: Number, default: 1 },
    joinedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    notes: [noteSchema],
    chat: [chatSchema],
    quiz: [quizSchema],
    code: { type: String, required: true, unique: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Group', groupSchema);
