const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const tasksRouter = require('./routes/tasks');
const timesheetRouter = require('./routes/timesheet');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/tasks', tasksRouter);
app.use('/api/timesheet', timesheetRouter);

app.get('/', (req, res) => res.send({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on ${PORT}`));
