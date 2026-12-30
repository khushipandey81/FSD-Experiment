const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);
let students;

app.post('/students', async (req, res) => {
  try {
    const { name, age, course } = req.body;
    if (!name || !Number.isInteger(age)) {
      return res.status(400).json({ error: 'name and integer age are required' });
    }
    const result = await students.insertOne({ name, age, course: course || '' });
    res.status(201).json({ _id: result.insertedId, name, age, course: course || '' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/students', async (req, res) => {
  try {
    res.json(await students.find().toArray());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/students/:id', async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'Invalid student ID' });
    const updates = {};
    if (req.body.name !== undefined) updates.name = req.body.name;
    if (req.body.age !== undefined) updates.age = req.body.age;
    if (req.body.course !== undefined) updates.course = req.body.course;
    const result = await students.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updates }
    );
    if (!result.matchedCount) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/students/:id', async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'Invalid student ID' });
    const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });
    if (!result.deletedCount) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function start() {
  try {
    await client.connect();
    students = client.db('studentDB').collection('students');
    app.listen(7000, () => console.log('Student API running at http://localhost:7000'));
  } catch (err) {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  }
}

start();
