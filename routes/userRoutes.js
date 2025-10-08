const express = require('express');
const router = express.Router();
const {
  getUsers,
  createUser,
  userById,
} = require('../controllers/userController');
const { validate ,createUserSchema} = require('../middlewares/validate');


router.get('/', getUsers);
router.post('/', validate(createUserSchema),createUser);
router.get('/:_id', userById);

module.exports = router;
