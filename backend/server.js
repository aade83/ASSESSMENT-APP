const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- MODELS ---
const User = require('./models/User'); 
const Assessment = require('./models/Assessment'); 
const Journal = require('./models/Journal');
const Goal = require('./models/Goal');
const Badge = require('./models/Badge');
const Thought = require('./models/Thought');

const app = express();
app.use(cors()); 
app.use(express.json()); 

const MONGO_URI = 'mongodb+srv://yadavrao8324_db_user:8324aditya@cluster0.othp6sr.mongodb.net/'; // <--- ENSURE THIS IS YOUR ACTUAL URI
mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log('✅ MASTER SERVER: Connected to MongoDB'))
  .catch(err => console.error('❌ DB ERROR:', err.message));

const JWT_SECRET = "ultra_secret_hub_key_2026";


// AUTH & PROFILE

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: "Email exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: "Success" });
  } catch (error) { res.status(500).json({ error: "Registration failed" }); }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user._id, name: user.name }, JWT_SECRET, { expiresIn: '2h' });
    res.status(200).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { res.status(500).json({ error: "Login failed" }); }
});


// JOURNALS & AI PULSE

app.post('/api/journals', async (req, res) => {
  try {
    const entry = new Journal(req.body);
    await entry.save();
    res.status(201).json(entry);
  } catch (error) { res.status(500).json({ error: "Journal failed" }); }
});

app.get('/api/sentiment-pulse/:userId', async (req, res) => {
  try {
    const journals = await Journal.find({ userId: req.params.userId }).sort({ date: 1 });
    let status = "Stable";
    // Simplified logic: If last 3 notes are very short, assume "Low Engagement"
    if (journals.length >= 3 && journals.slice(-3).every(j => j.note.length < 10)) status = "Downward Trend Detected";
    res.status(200).json({ status });
  } catch (error) { res.status(500).json({ error: "Pulse failed" }); }
});


// ASSESSMENTS & RESULTS

app.post('/api/save-result', async (req, res) => {
  try {
    const result = new Assessment(req.body);
    await result.save();
    res.status(201).json(result);
  } catch (error) { res.status(500).json({ error: "Result save failed" }); }
});

app.get('/api/results/user/:userId', async (req, res) => {
  try {
    const results = await Assessment.find({ userId: req.params.userId }).sort({ dateTaken: 1 });
    res.status(200).json(results);
  } catch (error) { res.status(500).json({ error: "Fetch failed" }); }
});


// GOALS & RITUALS

app.get('/api/goals/:userId/:date', async (req, res) => {
  try {
    let goals = await Goal.findOne({ userId: req.params.userId, date: req.params.date });
    if (!goals) {
      goals = new Goal({ userId: req.params.userId, date: req.params.date, checklist: [
        { task: "Morning Sunlight", completed: false },
        { task: "3-Min Breathing", completed: false },
        { task: "Log a Thought", completed: false }
      ]});
      await goals.save();
    }
    res.status(200).json(goals);
  } catch (error) { res.status(500).json({ error: "Goals failed" }); }
});


// CBT & BIOMETRICS

app.post('/api/thoughts/reframe', async (req, res) => {
  try {
    const newThought = new Thought(req.body);
    await newThought.save();
    res.status(201).json(newThought);
  } catch (error) { res.status(500).json({ error: "Reframe failed" }); }
});

app.get('/api/biometric-correlation/:userId', async (req, res) => {
  // Mock sleep data linked to real scores
  const results = await Assessment.find({ userId: req.params.userId });
  const data = results.map(r => ({ date: r.dateTaken, sleep: 6 + Math.random()*2, anxiety: r.score }));
  res.status(200).json({ correlationData: data, insight: "Sleep correlates with stability." });
});

// --- PORT 5001 FOR MAC STABILITY ---
const PORT = 5001;
app.listen(PORT, '0.0.0.0', () => console.log(`🚀 MASTER SERVER: http://127.0.0.1:${PORT}`));