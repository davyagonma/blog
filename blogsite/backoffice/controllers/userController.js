const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'Utilisateur introuvable' });
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await Comment.deleteMany({ author: req.params.id });
    await Post.deleteMany({ author: req.params.id });
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Utilisateur supprimé' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const [users, posts, comments] = await Promise.all([
      User.countDocuments(),
      Post.countDocuments(),
      Comment.countDocuments()
    ]);
    res.json({ success: true, data: { users, posts, comments } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

