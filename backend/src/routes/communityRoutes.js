// src/routes/communityRoutes.js
const express = require('express');
const router = express.Router();
const { getTrending, getRecent } = require('../controllers/communityController');

router.get('/trending', getTrending);
router.get('/recent', getRecent);

module.exports = router;
