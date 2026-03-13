module.exports = [
  {
    $project: {
      songId: 1,
      artistId: 1,
      playCount: 1,
      createdAt: 1
    }
  }
];