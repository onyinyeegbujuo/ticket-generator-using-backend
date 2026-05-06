const Ticket = require("../models/Ticket");


// =========================
// 🔹 VALIDATION MIDDLEWARE (like your style)
// =========================
exports.checkBody = (req, res, next) => {
  console.log("Validation is running...");

  const { name, email, github } = req.body;

  // check required fields
  if (!name || !email || !github) {
    return res.status(400).json({
      status: "fail",
      message: "Please provide name, email and github"
    });
  }

  // email format check
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

  if (!emailPattern.test(email)) {
    return res.status(400).json({
      status: "fail",
      message: "Please provide a valid email"
    });
  }

  // check avatar
  if (!req.file) {
    return res.status(400).json({
      status: "fail",
      message: "Please upload an avatar image"
    });
  }

  // file type
  const allowedTypes = ["image/png", "image/jpeg"];

  if (!allowedTypes.includes(req.file.mimetype)) {
    return res.status(400).json({
      status: "fail",
      message: "Only PNG or JPG images are allowed"
    });
  }

  // file size
  if (req.file.size > 500 * 1024) {
    return res.status(400).json({
      status: "fail",
      message: "Image must be less than 500KB"
    });
  }

  // everything is fine
  next();
};



// =========================
// 🔹 CREATE TICKET
// =========================
exports.createTicket = async (req, res) => {
  try {
    const { name, email, github } = req.body;

    const newTicket = await Ticket.create({
      name,
      email,
      github,
      avatar: req.file.filename,
      ticketId: Math.floor(10000 + Math.random() * 90000)
    });

    res.status(201).json({
      status: "success",
      data: {
        id: newTicket._id
      }
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error creating ticket"
    });
  }
};


// =========================
// 🔹 GET SINGLE TICKET
// =========================
exports.getTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: "fail",
        message: "Ticket not found"
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        ticket
      }
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error fetching ticket"
    });
  }
};