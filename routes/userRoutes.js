const express = require('express');
const router = express.Router();
const {
  getUsers,
  createUser,
  userById,
  deleteUserById,
} = require('../controllers/userController');
const { validate, createUserSchema } = require('../middlewares/validate');

router.get('/', getUsers);
router.post('/', validate(createUserSchema), createUser);
router.get('/:_id', userById);
router.delete('/:_id', deleteUserById);


module.exports = router;
