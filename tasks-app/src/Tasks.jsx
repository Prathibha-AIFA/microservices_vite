import React, { useEffect, useState } from 'react';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const fetchTasks = async () => {
    const res = await fetch('http://localhost:4000/tasks');
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async () => {
    if (!newTask) return;
    const res = await fetch('http://localhost:4000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTask })
    });
    const data = await res.json();
    setTasks([...tasks, data]);
    setNewTask('');
  };

  const toggleTask = async (task) => {
    const res = await fetch(`http://localhost:4000/tasks/${task._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !task.completed })
    });
    const data = await res.json();
    setTasks(tasks.map(t => t._id === data._id ? data : t));
  };

  const deleteTask = async (task) => {
    await fetch(`http://localhost:4000/tasks/${task._id}`, { method: 'DELETE' });
    setTasks(tasks.filter(t => t._id !== task._id));
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', margin: '10px' }}>
      <h3>✅ Tasks</h3>
      <div>
        <input
          type="text"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="Add new task"
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map(task => (
          <li key={task._id} style={{ margin: '5px 0' }}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task)}
            />
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none', marginLeft: '5px' }}>
              {task.title}
            </span>
            <button onClick={() => deleteTask(task)} style={{ marginLeft: '10px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
