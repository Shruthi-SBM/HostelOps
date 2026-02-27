const Complaint = require("../models/Complaint");

exports.createComplaint = async (req, res) => {
  const { category, description, priority } = req.body;

  const complaint = await Complaint.create({
    user: req.user.id,
    category,
    description,
    priority
  });

  res.status(201).json(complaint);
};

exports.getMyComplaints = async (req, res) => {
  const complaints = await Complaint.find({ user: req.user.id });
  res.json(complaints);
};

exports.getAllComplaints = async (req, res) => {
  const { category, status } = req.query;

  let filter = {};
  if (category) filter.category = category;
  if (status) filter.status = status;

  const complaints = await Complaint.find(filter).populate("user", "name email");

  res.json(complaints);
};

exports.updateStatus = async (req, res) => {
  const { status } = req.body;

  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    return res.status(404).json({ message: "Complaint not found" });
  }

  complaint.status = status;
  await complaint.save();

  res.json(complaint);
};