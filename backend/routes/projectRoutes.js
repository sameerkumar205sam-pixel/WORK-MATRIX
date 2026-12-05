
const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// GET: All projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    console.error("GET PROJECT ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

// POST: Create project
router.post("/", async (req, res) => {
  try {
    const { name, description, deadline, status } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Project name is required"
      });
    }

    const project = new Project({
      name: name.trim(),
      description: description || "",
      deadline: deadline || null,
      status: status || "Not Started"
    });

    const savedProject = await project.save();

    console.log("PROJECT SAVED:", savedProject._id);

    res.status(201).json(savedProject);

  } catch (error) {
    console.error("PROJECT CREATE ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
});

// PUT: Update project
router.put("/:id", async (req, res) => {
  try {
    const { name, description, deadline, status } = req.body;
    const updates = {};

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          message: "Project name cannot be empty"
        });
      }
      updates.name = name.trim();
    }

    if (description !== undefined) updates.description = description;
    if (deadline !== undefined) updates.deadline = deadline || null;
    if (status !== undefined) updates.status = status;

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    res.status(200).json(project);

  } catch (error) {
    console.error("UPDATE PROJECT ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
});

// DELETE: Delete project
router.delete("/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    res.status(200).json({
      message: "Project deleted successfully"
    });

  } catch (error) {
    console.error("DELETE PROJECT ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
