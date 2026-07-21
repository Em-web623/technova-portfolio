const Project = require("../models/Project");

const saveProject = async (req, res) => {
  try {
    const project = new Project(req.body);

    await project.save();

    res.status(201).json({
      success: true,
      message: "Project request submitted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = { saveProject };