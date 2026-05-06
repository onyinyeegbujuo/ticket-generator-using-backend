const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  name: String,
  email: String,
  github: String,
  avatar: String,
  ticketId: Number
});

module.exports = mongoose.model("Ticket", ticketSchema);