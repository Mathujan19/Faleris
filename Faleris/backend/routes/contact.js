const express = require('express');
const router = express.Router();
const Submission = require('../models/Submission');

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ error: 'Missing fields' });

    const submission = new Submission({ name, email, message });
    await submission.save();
    return res.status(201).json({ message: 'Submission saved' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const subs = await Submission.find().sort({ createdAt: -1 }).limit(50);
    res.json(subs);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;