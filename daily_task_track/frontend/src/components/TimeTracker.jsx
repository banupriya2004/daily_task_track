import React, { useRef, useEffect } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function TimeTracker({ tasks }){
  const activeTaskRef = useRef('');
  const activeStartRef = useRef(null);
  const tickRef = useRef(null);

  useEffect(() => {
    function handleVisibility(){
      if(document.visibilityState === 'visible'){
        activeStartRef.current = Date.now();
      } else {
        flush();
      }
    }
    document.addEventListener('visibilitychange', handleVisibility);
    tickRef.current = setInterval(flush, 30_000);
    scheduleMidnightTimesheet();
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      clearInterval(tickRef.current);
    };
  }, [tasks]);

  async function flush(){
    if(!activeTaskRef.current || !activeStartRef.current) return;
    const seconds = Math.round((Date.now() - activeStartRef.current)/1000);
    if(seconds <= 0) { activeStartRef.current = Date.now(); return; }
    try{
      await axios.post(`${API}/tasks/${activeTaskRef.current}/log`, { seconds, date: new Date() });
      activeStartRef.current = Date.now();
    }catch(e){
      console.error(e);
    }
  }

  function scheduleMidnightTimesheet(){
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);
    const ms = tomorrow - now;
    setTimeout(async () => {
      try{
        const date = new Date().toISOString().split('T')[0];
        await axios.post(`${API}/timesheet/generate`, { date });
        // add in-page alert
        const el = document.createElement('div');
        el.className = 'alert';
        el.textContent = 'Timesheet generated for ' + date;
        document.querySelector('.container').prepend(el);
      }catch(e){ console.error(e); }
      scheduleMidnightTimesheet();
    }, ms + 1000);
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Time Tracker</h3>
      <p>Select an active task to track time (works while page is open).</p>
      <select onChange={(e)=>{ activeTaskRef.current = e.target.value; activeStartRef.current = Date.now(); }}>
        <option value="">-- Select task --</option>
        {tasks.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
      </select>
      <div style={{ marginTop:10 }}>
        <button onClick={flush}>Save Now</button>
        <button onClick={async ()=>{ const date = new Date().toISOString().split('T')[0]; await axios.post(`${API}/timesheet/generate`, { date }); alert('Timesheet generated'); }}>Generate Timesheet (Now)</button>
      </div>
    </div>
  );
}
