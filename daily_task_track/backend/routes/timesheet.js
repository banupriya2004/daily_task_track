const express = require('express');
const router = express.Router();
const db = require('../models/db');

router.post('/generate', async (req, res) => {
  const { date } = req.body;
  const day = date || new Date().toISOString().split('T')[0];
  try {
    const [summary] = await db.query(
      `SELECT t.id, t.title, COALESCE(SUM(l.seconds),0) as seconds
       FROM tasks t
       LEFT JOIN task_logs l ON t.id = l.task_id AND DATE(l.date) = ?
       GROUP BY t.id, t.title`,
      [day]
    );
    const totalSeconds = summary.reduce((s, r) => s + Number(r.seconds), 0);
    const timesheetData = JSON.stringify(summary);
    await db.query('INSERT INTO timesheets (date, data, total_seconds) VALUES (?, ?, ?)', [day, timesheetData, totalSeconds]);
    res.json({ date: day, totalSeconds, summary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, date, total_seconds, created_at FROM timesheets ORDER BY date DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

module.exports = router;
