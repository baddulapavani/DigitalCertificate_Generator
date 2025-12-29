const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
  name: String,
  course: String,
  startDate: String,
  endDate: String,
  certificateId: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Certificate", certificateSchema);
