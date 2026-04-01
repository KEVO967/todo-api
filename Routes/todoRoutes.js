const express = require('express');
const router = express.Router();

let todos = [];

// GET all todos
router.get('/', (req, res) => {
  res.json(todos);
});

// POST create todo
router.post('/', (req, res) => {
  const { title } = req.body;
  const newTodo = {
    id: Date.now(),
    title,
    completed: false
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PUT update todo
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) return res.status(404).json({ message: 'Not found' });

  todo.completed = !todo.completed;
  res.json(todo);
});

// DELETE todo
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.json({ message: 'Deleted' });
});

module.exports = router;