const Joi = require('joi');

// Extend Joi to validate MongoDB ObjectId
Joi.objectId = () => Joi.string().pattern(/^[0-9a-fA-F]{24}$/, 'valid ObjectId');

// Schemas
const createUserSchema = Joi.object({
    name: Joi.string().required().description('Full name of the user'),
    email: Joi.string()
      .email({ tlds: { allow: false } }) // validates standard email format
      .required()
      .description('Email of the user'),
    age: Joi.number().optional().description('Age of the user'),
  });
  
const getUserByIdSchema = Joi.object({
  _id: Joi.objectId().required().description('MongoDB ObjectId of the user'),
});

// Middleware for validation
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error } = schema.validate(req[property]);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    next();
  };
};

module.exports = { validate, createUserSchema, getUserByIdSchema };
