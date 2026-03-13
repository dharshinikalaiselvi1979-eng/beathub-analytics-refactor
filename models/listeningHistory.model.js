const mongoose = require("mongoose");

const listeningHistorySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  songId: {
    type: String,
    required: true,
    index: true
  },
  artistId: {
    type: String,
    required: true,
    index: true
  },
  playCount: {
    type: Number,
    default: 1
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("ListeningHistory", listeningHistorySchema);