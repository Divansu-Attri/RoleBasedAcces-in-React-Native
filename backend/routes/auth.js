const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const { registerValidator, loginValidator } = require('../utils/validators');


const router = express.Router();

// @route POST /api/auth/register
// @desc register user
// @access public
router.post('/register', registerValidator, async (req, res) => {
const errors = validationResult(req);
if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });


const { name, email, password } = req.body;


try {
let user = await User.findOne({ email });
if (user) return res.status(400).json({ msg: 'User already exists' });


user = new User({ name, email, password });


const salt = await bcrypt.genSalt(10);
user.password = await bcrypt.hash(password, salt);


await user.save();


const payload = { user: { id: user._id } };
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });


res.json({
    message:"Registeration Successfull", 
    token: token,
    id: user._id
 });
 console.log("user_id ", user._id)
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


// @route POST /api/auth/login
// @desc login user
// @access public
router.post('/login', async (req, res) => {
const errors = validationResult(req);
if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });


const { email, password } = req.body;


try {
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ msg: 'Invalid credentials' });


const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });


const payload = { user: { id: user._id } };
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });


res.json({ 
     message:"LogIn Successfull", 
     name: user.name,
     email: user.email,
     role: user.role,
    token: token
 });
 console.log(token, user._id)
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});


module.exports = router;