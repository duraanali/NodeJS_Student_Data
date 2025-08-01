import express from "express";
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService.js";

const router = express.Router();

// GET /api/students - Get all students
router.get("/", async (req, res) => {
  try {
    const students = await getAllStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/students/:id - Get student by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const student = await getStudentById(id);
    res.json(student);
  } catch (error) {
    if (error.message === "Student not found") {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// POST /api/students - Create new student
router.post("/", async (req, res) => {
  try {
    const { name, email, age, grade, major } = req.body;
    const newStudent = await createStudent({ name, email, age, grade, major });
    res.status(201).json(newStudent);
  } catch (error) {
    if (
      error.message === "Missing required fields" ||
      error.message === "Email already exists"
    ) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/students/:id - Update student
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const updatedStudent = await updateStudent(id, updateData);
    res.json(updatedStudent);
  } catch (error) {
    if (error.message === "Student not found") {
      return res.status(404).json({ error: error.message });
    }
    if (error.message === "Email already exists") {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/students/:id - Delete student
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedStudent = await deleteStudent(id);
    res.json(deletedStudent);
  } catch (error) {
    if (error.message === "Student not found") {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

export default router;
