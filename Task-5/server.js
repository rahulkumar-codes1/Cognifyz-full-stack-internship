const express = require("express");
const path = require("path");

const app = express();
const PORT = 3004;

app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Temporary student data
let students = [
    {
        id: 1,
        name: "Rahul Kumar",
        email: "rahul@example.com",
        course: "BCA",
        age: 21
    },
    {
        id: 2,
        name: "Amit Kumar",
        email: "amit@example.com",
        course: "MCA",
        age: 22
    }
];

let nextId = 3;

// READ - Get all students
app.get("/api/students", (req, res) => {
    res.json(students);
});

// CREATE - Add a student
app.post("/api/students", (req, res) => {
    const { name, email, course, age } = req.body;

    if (!name || !email || !course || !age) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    const newStudent = {
        id: nextId++,
        name,
        email,
        course,
        age: Number(age)
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully!",
        student: newStudent
    });
});

// UPDATE - Update a student
app.put("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(item => item.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found."
        });
    }

    const { name, email, course, age } = req.body;

    if (!name || !email || !course || !age) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    student.name = name;
    student.email = email;
    student.course = course;
    student.age = Number(age);

    res.json({
        message: "Student updated successfully!",
        student
    });
});

// DELETE - Remove a student
app.delete("/api/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found."
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});