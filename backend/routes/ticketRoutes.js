const express = require("express");
const multer = require("multer");
const path = require("path");

const ticketController = require("../controllers/ticketController");

const router = express.Router();

// multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });


// 🔥 ORDER IS IMPORTANT
router.post(
  "/",
  upload.single("avatar"),
  ticketController.checkBody,   // 👈 your validation
  ticketController.createTicket
);
router.get("/:id", ticketController.getTicket);

module.exports = router;