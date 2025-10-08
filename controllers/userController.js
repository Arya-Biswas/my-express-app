const User = require('../models/userModel');

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createUser = async (req, res) => {
  const { name, email, age } = req.body;
  try {
    const user = new User({ name, email, age });
    const savedUser = await user.save();
    res.status(200).json({
      message: 'User created successfully',
      user: savedUser,
    });
  } catch (err) {
    res.status(400).json({
      message: err?.message || 'Something went wrong',
    });
  }
};

const userById = async (req, res) => {
  try {
    const { _id } = req?.params;
    let response = await User.findById(_id);
    res.json({
      message: 'User data fetched successfully.',
      user: response,
    });
  } catch (err) {
    res.status(400).json({
      message: err?.message || 'Something went wrong',
    });
  }
};

module.exports = { getUsers, createUser, userById };
