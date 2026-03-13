module.exports = (artistId) => [
  {
    $match: { artistId: artistId }
  },
  {
    $group: {
      _id: "$songId",
      totalPlays: { $sum: "$playCount" }
    }
  },
  {
    $sort: { totalPlays: -1 }
  }
];