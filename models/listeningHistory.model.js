const mongoose = require("mongoose");

const listeningHistorySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  songId: {
    type: String,
    required: true
  },
  artistId: {
    type: String,
    required: true
  },
  playCount: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("ListeningHistory", listeningHistorySchema);