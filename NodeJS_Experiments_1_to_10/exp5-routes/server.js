const express = require('express');
const app = express();
app.use(express.json());

let items = [
  { id: 1, name: 'Notebook' },
  { id: 2, name: 'Pen' }
];

// GET
app.get('/items', (req, res) => res.json(items));

// POST
app.post('/items', (req, res) => {
  const item = { id: Date.now(), name: req.body.name };
  if (!item.name) return res.status(400).json({ error: 'name is required' });
  items.push(item);
  res.status(201).json(item);
});

// PUT
app.put('/items/:id', (req, res) => {
  const item = items.find(x => x.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  if (req.body.name) item.name = req.body.name;
  res.json(item);
});

// DELETE
app.delete('/items/:id', (req, res) => {
  const oldLength = items.length;
  items = items.filter(x => x.id !== Number(req.params.id));
  if (items.length === oldLength) return res.status(404).json({ error: 'Item not found' });
  res.json({ message: 'Item deleted successfully' });
});

app.listen(5000, () => console.log('CRUD routes running at http://localhost:5000'));
