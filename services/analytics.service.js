const ListeningHistory = require("../models/listeningHistory.model");
const trendingPipeline = require("../pipelines/trendingSongs.pipeline");
const artistPipeline = require("../pipelines/artistStats.pipeline");

exports.getTrendingSongs = async () => {
  return await ListeningHistory.aggregate(trendingPipeline).allowDiskUse(true);
};

exports.getArtistStats = async (artistId) => {
  const pipeline = artistPipeline(artistId);
  return await ListeningHistory.aggregate(pipeline);
};