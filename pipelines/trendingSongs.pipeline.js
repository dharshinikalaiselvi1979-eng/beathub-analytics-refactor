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
  }
];