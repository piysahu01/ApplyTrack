
const express = require("express");

const Application = require("../models/Application");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE APPLICATION
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      companyName,
      jobRole,
      location,
      applicationDate,
      status,
      notes,
    } = req.body;

    // Validate required fields
    if (!companyName || !jobRole) {
      return res.status(400).json({
        success: false,
        message: "Company name and job role are required",
      });
    }

    // Create application
    const application = await Application.create({
      userId: req.userId,
      companyName,
      jobRole,
      location,
      applicationDate,
      status,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      application,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create application",
      error: error.message,
    });
  }
});

// GET ALL APPLICATIONS OF LOGGED-IN USER
router.get("/", authMiddleware, async (req, res) => {
  try {
    // Find only applications belonging to the logged-in user
    const applications = await Application.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
});

// UPDATE APPLICATION
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const updatedApplication = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.userId,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      application: updatedApplication,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update application",
      error: error.message,
    });
  }
});


// DELETE APPLICATION
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deletedApplication = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!deletedApplication) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
      application: deletedApplication,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete application",
      error: error.message,
    });
  }
});

module.exports = router;
