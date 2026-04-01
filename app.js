const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const todoRoutes = require('./Routes/todoRoutes');
app.use('/api/todos', todoRoutes);

app.get('/', (req, res) => {
  res.send('Todo API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});