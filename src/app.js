const express = require("express");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

const students = [
  { id: 1, name: "John Doe", age: 20 },
  { id: 2, name: "Jane Smith", age: 22 },
  { id: 3, name: "Alice Johnson", age: 19 },
];

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).send("Student not found");
  }
  res.json(student);
});

app.post("/students", (req, res) => {
  console.log("POST request received", req.body);
  students.push(...req.body);
  res.status(201).json({ message: "Student created successfully", students });
});

app.delete("/students/:id", (req, res) => {
  const findyById = students.some((s) => s.id === parseInt(req.params.id));
  if (!findyById) {
    return res.status(404).send("Student not found");
  }
  const newStudents = students.filter((s) => s.id !== parseInt(req.params.id));
  res.json({ message: "Student deleted successfully", students: newStudents });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
