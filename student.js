const express = require('express');
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "Rahul", department: "CSE", email: "rahul@gmail.com", year: 3 },
  { id: 2, name: "Arjun", department: "ECE", email: "arjun@gmail.com", year: 2 }
];


// GET all students
app.get('/students', (req, res) => {
  res.status(200).json(students);
});


// GET single student
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});


// POST add new student
app.post('/students', (req, res) => {

  const { name, department, email, year } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email required" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    department,
    email,
    year
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });
});


// PUT update student
app.put('/students/:id', (req, res) => {

  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, department, email, year } = req.body;

  if (name) student.name = name;
  if (department) student.department = department;
  if (email) student.email = email;
  if (year) student.year = year;

  res.status(200).json({
    message: "Student updated",
    student
  });
});


// DELETE student
app.delete('/students/:id', (req, res) => {

  const index = students.findIndex(s => s.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students.splice(index, 1);

  res.status(200).json({
    message: "Student deleted successfully"
  });
});


// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});