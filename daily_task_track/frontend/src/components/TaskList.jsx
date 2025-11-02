import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function TaskList({ tasks, refresh }){
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const interval = setInterval(checkReminders, 20_000);
    checkReminders();
    return () => clearInterval(interval);
  }, [tasks]);

  function checkReminders(){
    const now = new Date();
    const newAlerts = [];
    tasks.forEach(t => {
      if(t.remind_at){
        const ra = new Date(t.remind_at);
        // trigger if within same minute
        if(Math.abs(now - ra) < 60_000){
          newAlerts.push(`Reminder: ${t.title} (scheduled ${t.remind_at})`);
        }
      }
    });
    if(newAlerts.length) setAlerts(prev => [...prev, ...newAlerts]);
  }

  async function markDone(id){
    await axios.put(`${API}/tasks/${id}`, { status: 'done' });
    refresh();
  }

  async function deleteTask(id){
    await axios.delete(`${API}/tasks/${id}`);
    refresh();
  }

  return (
    <div>
      <h3>Tasks</h3>
      {alerts.map((a,i) => <div key={i} className="alert">{a}</div>)}
      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            <strong>{t.title}</strong> — {t.status} {' '}
            <button onClick={()=>markDone(t.id)}>Done</button>
            <button onClick={()=>deleteTask(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
