import express from 'express';
import { connectDB, Collection, ObjectId } from './db.js';

const app = express();
app.use(express.json());

connectDB()

app.get('/users', async (req, res) => {
  try {
    const users = await Collection('users').find().toArray();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});


app.get('/users/:id', async (req, res) => {
  try {
    const user = await Collection('users').findOne({ _id: new ObjectId(req.params.id) });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Invalid ID or server error' });
  }
});


app.post('/users', async (req, res) => {
  try {
    const result = await Collection('users').insertOne(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create user' });
  }
});


app.listen(3000, () => {
     console.log('Server running on http://localhost:3000')});
