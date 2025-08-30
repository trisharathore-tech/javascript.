const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Alice", age: 20 },
  { id: 2, name: "Bob", age: 22 },
  { id: 3, name: "Charlie", age: 19 }
];

app.get('/students', (req, res) => {
  res.status(200).json(students);
});

app.post('/students', (req, res) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ error: "Name and age are required" });
  }
  
  const newStudent = {
    id: students.length + 1,
    name,
    age
  };
  
  students.push(newStudent);
  
  res.status(201).json(newStudent);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});