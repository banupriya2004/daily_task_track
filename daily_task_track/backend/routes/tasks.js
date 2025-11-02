const express = require('express');
const router = express.Router();
const db = require('../models/db');

// create task
router.post('/', async (req, res) => {
  const { title, start_time, end_time, remind_at } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO tasks (title, start_time, end_time, remind_at) VALUES (?, ?, ?, ?)`,
      [title, start_time || null, end_time || null, remind_at || null]
    );
    res.json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

// list tasks
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM tasks ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

// update task
router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const fields = req.body;
  const keys = Object.keys(fields);
  if (!keys.length) return res.status(400).send({ error: 'No fields' });
  const setSql = keys.map(k => `${k} = ?`).join(', ');
  const values = keys.map(k => fields[k]);
  values.push(id);
  try {
    await db.query(`UPDATE tasks SET ${setSql} WHERE id = ?`, values);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

// delete task
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM tasks WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

// log time for a task
router.post('/:id/log', async (req, res) => {
  const id = req.params.id;
  const { seconds, date } = req.body;
  try {
    await db.query('INSERT INTO task_logs (task_id, seconds, date) VALUES (?, ?, ?)', [id, seconds, date || new Date()]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

module.exports = router;
