import React, { useState, useEffect } from 'react';

export default function Schedule() {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ time: '', event: '' });

  
  const fetchEvents = async () => {
    const res = await fetch('http://localhost:4000/schedule');
    const data = await res.json();
    setEvents(data);
  };

 
  const addEvent = async () => {
    if (!newEvent.time || !newEvent.event) return alert("Please enter both time and event!");
    const res = await fetch('http://localhost:4000/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEvent)
    });
    const data = await res.json();
    setEvents([...events, data]);
    setNewEvent({ time: '', event: '' });
  };

  const updateEvent = async (id, updated) => {
    const res = await fetch(`http://localhost:4000/schedule/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    });
    const data = await res.json();
    setEvents(events.map(ev => ev._id === id ? data : ev));
  };

 
  const deleteEvent = async (id) => {
    await fetch(`http://localhost:4000/schedule/${id}`, { method: 'DELETE' });
    setEvents(events.filter(ev => ev._id !== id));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', margin: '10px' }}>
      <h3> Daily Schedule</h3>

      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Time (e.g. 07:00 AM)"
          value={newEvent.time}
          onChange={e => setNewEvent({ ...newEvent, time: e.target.value })}
        />
        <input
          type="text"
          placeholder="Event (e.g. Gym, Study)"
          value={newEvent.event}
          onChange={e => setNewEvent({ ...newEvent, event: e.target.value })}
          style={{ marginLeft: '5px' }}
        />
        <button onClick={addEvent} style={{ marginLeft: '10px' }}>Add</button>
      </div>

      <table border="1" width="100%" cellPadding="5">
        <thead>
          <tr>
            <th>Time</th>
            <th>Event</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((ev) => (
            <tr key={ev._id}>
              <td>{ev.time}</td>
              <td>{ev.event}</td>
              <td>
                <button
                  onClick={() => {
                    const newText = prompt("Update Event:", ev.event);
                    if (newText) updateEvent(ev._id, { time: ev.time, event: newText });
                  }}
                >
                  Edit
                </button>
                <button onClick={() => deleteEvent(ev._id)} style={{ marginLeft: '5px' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
