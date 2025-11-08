const express = require('express');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const auth = require('../middleware/auth'); // <-- ensure this is imported
const { requireAdmin } = require('../middleware/roles'); // <-- roles middleware
const { updateRoleValidator, updateUserValidator } = require('../utils/validators');

const router = express.Router();

// @route GET /api/users/me
// @desc  get current user
// @access private
router.get('/me', auth, async (req, res) => {
  try {
    // req.user already populated by auth middleware (without password)
    res.json(req.user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route GET /api/users
// @desc  get all users (admin only)
// @access private (admin)
router.get('/', auth, requireAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route GET /api/users/roles
// @desc  list available roles (admin only)
// @access private (admin)
router.get('/roles', auth, requireAdmin, async (req, res) => {
  try {
    const { rolesEnum } = require('../models/User');
    res.json({ roles: rolesEnum });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route GET /api/users/:id
// @desc  get user by id (admin or owner)
// @access private
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // allow admin or owner
    if (req.user.role !== 'Admin' && String(req.user._id) !== String(user._id)) {
      return res.status(403).json({ msg: 'Forbidden' });
    }

    res.json(user);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'User not found' });
    res.status(500).send('Server error');
  }
});

// @route POST /api/users
// @desc  create a user (admin only) - admin can create and set role
// @access private (admin)
router.post('/', auth, requireAdmin, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ msg: 'Name, email and password are required' });

    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    user = new User({ name, email, password, role });
    // hash password
    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();
    res.status(201).json({ msg: 'User created', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route PUT /api/users/:id
// @desc  update user (admin or owner) - cannot change role here
// @access private
router.put('/:id', auth, updateUserValidator, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // allow admin or owner
    if (req.user.role !== 'Admin' && String(req.user._id) !== String(user._id)) return res.status(403).json({ msg: 'Forbidden' });

    const { name, email } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;

    await user.save();
    res.json({ msg: 'User updated', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route PUT /api/users/:id/password
// @desc  admin or owner reset/change password
// @access private
router.put('/:id/password', auth, async (req, res) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) return res.status(400).json({ msg: 'Password must be at least 6 characters' });

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // allow admin or owner
    if (req.user.role !== 'Admin' && String(req.user._id) !== String(user._id)) return res.status(403).json({ msg: 'Forbidden' });

    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ msg: 'Password updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route DELETE /api/users/:id
// @desc  delete user (admin only)
// @access private (admin)
router.delete('/:id', auth, requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // optional safety: prevent deleting yourself
    if (String(req.user._id) === String(user._id)) {
      return res.status(400).json({ msg: 'Admin cannot delete themselves' });
    }

    await user.deleteOne();
    res.json({ msg: 'User removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route PUT /api/users/:id/role
// @desc  change role (admin only)
// @access private (admin)
router.put('/:id/role', auth, requireAdmin, updateRoleValidator, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // prevent demoting the only admin
    if (user.role === 'Admin' && req.body.role !== 'Admin') {
      const adminCount = await User.countDocuments({ role: 'Admin' });
      if (adminCount <= 1) {
        return res.status(400).json({ msg: 'Cannot remove the last Admin' });
      }
    }

    user.role = req.body.role;
    await user.save();
    res.json({ msg: 'Role updated', user: { id: user.id, role: user.role } });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
