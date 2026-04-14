const express = require('express');
const router = express.Router();
const { register } = require('../controllers/authController');

// All paths here are prefixed with /api/auth in the main app
router.post('/register', register);

module.exports = router;