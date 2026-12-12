
import express from "express";
import Task from "../models/Task.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// All task routes require login
router.use(authMiddleware);

// GET ALL TASKS
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json(tasks);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch tasks."
    });
  }
});

// ADD NEW TASK
router.post("/", async (req, res) => {
  try {
    const { title, priority, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required."
      });
    }

    const task = await Task.create({
      user: req.user._id,
      title: title.trim(),
      priority,
      dueDate: dueDate || null
    });

    res.status(201).json({
      message: "Task created successfully!",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to create task."
    });
  }
});

// UPDATE TASK
router.put("/:id", async (req, res) => {
  try {
    const { title, completed, priority, dueDate } = req.body;

    const updates = {};

    if (title !== undefined) updates.title = title.trim();
    if (completed !== undefined) updates.completed = completed;
    if (priority !== undefined) updates.priority = priority;
    if (dueDate !== undefined) updates.dueDate = dueDate || null;

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.status(200).json({
      message: "Task updated successfully!",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to update task."
    });
  }
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.status(200).json({
      message: "Task deleted successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to delete task."
    });
  }
});

export default router;