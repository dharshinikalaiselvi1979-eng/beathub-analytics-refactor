const analyticsService = require("../services/analytics.service");

exports.getTrendingSongs = async (req, res) => {
  try {
    const data = await analyticsService.getTrendingSongs();
    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getArtistStats = async (req, res) => {
  try {
    const artistId = req.params.artistId;

    const data = await analyticsService.getArtistStats(artistId);

    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};