const Contact = require("../models/Contact");

const createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      message
    });

    await newContact.save();

    res.json({ message: "Saved Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};

module.exports = { createContact };