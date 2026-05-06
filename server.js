const express = require('express');
const mongoose = require('mongoose');

const app = express();

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mydbn';

mongoose.connect(mongoUri)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

app.use(express.json());


const Schema = mongoose.Schema;
const userSchema = new Schema({
  name: String,
  email: String
});

const User = mongoose.model('User', userSchema);


app.get('/', (req, res) => {
  res.send('Hello World');
});

app.post('/users', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send(user);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});