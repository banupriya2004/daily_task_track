import React, { useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function TaskForm({ onAdded }){
  const [title, setTitle] = useState('');
  const [remindAt, setRemindAt] = useState('');

  async function add(){
    if(!title) return alert('Please enter a title');
    try{
      await axios.post(`${API}/tasks`, { title, remind_at: remindAt || null });
      setTitle(''); setRemindAt('');
      onAdded();
    }catch(e){
      console.error(e);
      alert('Error adding task');
    }
  }

  return (
    <div>
      <h3>Add Task</h3>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title" />
      <input type="datetime-local" value={remindAt} onChange={e=>setRemindAt(e.target.value)} />
      <button onClick={add}>Add</button>
    </div>
  );
}
