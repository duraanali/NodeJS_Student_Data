import prisma from "../lib/prisma.js";

// Get all students
export async function getAllStudents() {
  try {
    return await prisma.student.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (error) {
    throw new Error("Error fetching students");
  }
}

// Get student by ID
export async function getStudentById(id) {
  try {
    const student = await prisma.student.findUnique({
      where: { id },
    });

    if (!student) {
      throw new Error("Student not found");
    }

    return student;
  } catch (error) {
    throw error;
  }
}

// Create new student
export async function createStudent(studentData) {
  try {
    const { name, email, age, grade, major } = studentData;

    // Basic validation
    if (!name || !email || !age || !grade) {
      throw new Error("Missing required fields");
    }

    // Check if email already exists
    const existingStudent = await prisma.student.findUnique({
      where: { email },
    });

    if (existingStudent) {
      throw new Error("Email already exists");
    }

    return await prisma.student.create({
      data: {
        name,
        email,
        age: parseInt(age),
        grade,
        major: major || null,
      },
    });
  } catch (error) {
    throw error;
  }
}

// Update student
export async function updateStudent(id, updateData) {
  try {
    const { name, email, age, grade, major } = updateData;

    // Check if student exists
    const existingStudent = await prisma.student.findUnique({
      where: { id },
    });

    if (!existingStudent) {
      throw new Error("Student not found");
    }

    // If email is being updated, check if it already exists for another student
    if (email && email !== existingStudent.email) {
      const emailExists = await prisma.student.findUnique({
        where: { email },
      });

      if (emailExists) {
        throw new Error("Email already exists");
      }
    }

    return await prisma.student.update({
      where: { id },
      data: {
        name,
        email,
        age: age ? parseInt(age) : undefined,
        grade,
        major,
      },
    });
  } catch (error) {
    throw error;
  }
}

// Delete student
export async function deleteStudent(id) {
  try {
    const student = await prisma.student.findUnique({
      where: { id },
    });

    if (!student) {
      throw new Error("Student not found");
    }

    await prisma.student.delete({
      where: { id },
    });

    return student;
  } catch (error) {
    throw error;
  }
}
