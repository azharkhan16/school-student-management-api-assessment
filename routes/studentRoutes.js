const express = require('express');
const router = express.Router();
const Student = require('../models/Student');


// Adding new student
router.post('/', async (req, res) => {
try {
const { id, name, cgpa } = req.body;
if (id == null || !name || !cgpa) {
return res.status(400).json({ message: 'id, name and cgpa are required' });
}


// Checking duplicate id
const exists = await Student.findOne({ id });
if (exists) {
return res.status(409).json({ message: 'Student with this id already exists' });
}


const student = new Student({ id, name, cgpa });
await student.save();
res.status(201).json(student);
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
});


//Viewing all students
router.get('/', async (req, res) => {
try {
const students = await Student.find();
res.json(students);
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
});


// View one student student using req.params.id
router.get('/:id', async (req, res) => {
try {
const id = Number(req.params.id);
const student = await Student.findOne({ id });
if (!student) return res.status(404).json({ message: 'Student not found' });
res.json(student);
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
});

// Updating  the student
router.put('/:id', async (req, res) => {
try {
const id = Number(req.params.id);
const { name, cgpa } = req.body;
const student = await Student.findOneAndUpdate(
{ id },
{ $set: { ...(name !== undefined && { name }), ...(cgpa !== undefined && { cgpa }) } },
{ new: true }
);
if (!student) return res.status(404).json({ message: 'Student not found' });
res.json(student);
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
});

// Deleting the student
router.delete('/:id', async (req, res) => {
try {
const id = Number(req.params.id);
const student = await Student.findOneAndDelete({ id });
if (!student) return res.status(404).json({ message: 'Student not found' });
res.json({ message: 'Student deleted' });
} catch (err) {
res.status(500).json({ message: 'Server error', error: err.message });
}
});


module.exports = router;
