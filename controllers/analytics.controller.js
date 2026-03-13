const analyticsService = require("../services/analytics.service");

exports.getTrendingSongs = async (req, res) => {
  try {
    const result = await analyticsService.getTrendingSongs();

    res.status(200).json({
      success: true,
      count: result.length,
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch trending songs",
      error: error.message
    });
  }
};

exports.getArtistStats = async (req, res) => {
  try {
    const { artistId } = req.params;

    const result = await analyticsService.getArtistStats(artistId);

    res.status(200).json({
      success: true,
      count: result.length,
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch artist stats",
      error: error.message
    });
  }
};