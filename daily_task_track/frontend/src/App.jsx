import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TimeTracker from './components/TimeTracker';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function App(){
  const [tasks, setTasks] = useState([]);

  async function fetchTasks(){
    try{
      const res = await axios.get(`${API}/tasks`);
      setTasks(res.data);
    }catch(e){
      console.error(e);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h1>Daily Task Track</h1>
      <TaskForm onAdded={fetchTasks} />
      <TaskList tasks={tasks} refresh={fetchTasks} />
      <TimeTracker tasks={tasks} />
    </div>
  );
}
