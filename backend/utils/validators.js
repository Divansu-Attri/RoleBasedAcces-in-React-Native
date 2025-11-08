const { body } = require('express-validator');
const { rolesEnum } = require('../models/User');


exports.registerValidator = [
body('name').notEmpty().withMessage('Name is required'),
body('email').isEmail().withMessage('Valid email is required'),
body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];


exports.loginValidator = [
body('email').isEmail().withMessage('Valid email is required'),
body('password').exists().withMessage('Password is required')
];


exports.updateRoleValidator = [
body('role').isIn(rolesEnum).withMessage('Invalid role')
];


exports.updateUserValidator = [
body('name').optional().isString(),
body('email').optional().isEmail(),
body('role').optional().isIn(rolesEnum)
];