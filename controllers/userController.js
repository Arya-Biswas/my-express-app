const User = require('../models/userModel');
const mongoose = require('mongoose');

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      message: 'Users fetched successfully',
      users,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Something went wrong' });
  }
};

// Create a new user
const createUser = async (req, res) => {
  const { name, email, age } = req.body;
  try {
    const user = new User({ name, email, age });
    const savedUser = await user.save();
    res.status(201).json({
      message: 'User created successfully',
      user: savedUser,
    });
  } catch (err) {
    res.status(400).json({
      message: err?.message || 'Something went wrong',
    });
  }
};

// Get a user by ID
const userById = async (req, res) => {
  try {
    const { _id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(_id)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const user = await User.findById(_id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      message: 'User data fetched successfully',
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err?.message || 'Something went wrong' });
  }
};

// Delete a user by ID
const deleteUserById = async (req, res) => {
  try {
    const { _id } = req.params;


    if (!mongoose.Types.ObjectId.isValid(_id)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const deletedUser = await User.findByIdAndDelete(_id);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err?.message || 'Something went wrong' });
  }
};

module.exports = { getUsers, createUser, userById, deleteUserById };
