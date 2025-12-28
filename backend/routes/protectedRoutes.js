const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');

// Publicly protected (Any logged-in user)
router.get('/profile', protect, (req, res) => {
    res.json({ message: `Welcome User ${req.user.id}` });
});

// Admin Only
router.get('/admin-dashboard', protect, authorize('admin'), (req, res) => {
    res.json({ message: "Welcome to the Admin Dashboard" });
});

module.exports = router;