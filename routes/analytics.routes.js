const express = require("express");
const router = express.Router();
const analyticsController = require("../controllers/analytics.controller");

// Trending songs endpoint
router.get("/trending", analyticsController.getTrendingSongs);

// Artist stats endpoint
router.get("/artist/:artistId", analyticsController.getArtistStats);

module.exports = router;