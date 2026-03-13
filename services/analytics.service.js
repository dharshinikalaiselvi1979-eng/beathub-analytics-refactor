const ListeningHistory = require("../models/listeningHistory.model");

const trendingPipeline = require("../pipelines/trendingSongs.pipeline");
const artistStatsPipeline = require("../pipelines/artistStats.pipeline");

exports.getTrendingSongs = async () => {
  return await ListeningHistory.aggregate(trendingPipeline);
};

exports.getArtistStats = async (artistId) => {
  const pipeline = artistStatsPipeline(artistId);
  return await ListeningHistory.aggregate(pipeline);
};