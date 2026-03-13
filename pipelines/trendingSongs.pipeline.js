module.exports = [
  {
    $group: {
      _id: "$songId",
      totalPlays: { $sum: "$playCount" }
    }
  },
  {
    $sort: { totalPlays: -1 }
  },
  {
    $limit: 10
  },
  {
    $project: {
      songId: "$_id",
      totalPlays: 1,
      _id: 0
    }
  }
];