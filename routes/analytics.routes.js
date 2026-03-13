const express = require("express");
const router = express.Router();
const analyticsController = require("../controllers/analytics.controller");

router.get("/trending", analyticsController.getTrendingSongs);
router.get("/artist/:artistId", analyticsController.getArtistStats);

module.exports = router;