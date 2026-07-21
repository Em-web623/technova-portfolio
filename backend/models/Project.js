const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true,
  },

  projectName: {
    type: String,
    required: true,
  },

  projectType: {
    type: String,
    required: true,
  },

  budget: {
    type: String,
  },

  deadline: {
    type: String,
  },

  description: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Project", projectSchema);