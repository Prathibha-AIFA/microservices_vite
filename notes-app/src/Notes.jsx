import React, { useEffect, useState } from 'react';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');

  const fetchNotes = async () => {
    try {
      const res = await fetch('http://localhost:4000/notes');
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error('Fetch notes error:', err);
    }
  };

  const addNote = async () => {
    if (!newNote.trim()) return alert("Note cannot be empty!");
    try {
      const res = await fetch('http://localhost:4000/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newNote })   
      });
      const data = await res.json();
      setNotes([...notes, data]);   
      setNewNote('');               
    } catch (err) {
      console.error('Add note error:', err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await fetch(`http://localhost:4000/notes/${id}`, { method: 'DELETE' });
      setNotes(notes.filter(n => n._id !== id));
    } catch (err) {
      console.error('Delete note error:', err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div style={{
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '10px',
      margin: '10px',
      width: '300px',
    }}>
      <h3>Quick Notes</h3>
      <div>
        <input
          type="text"
          placeholder="Write a note..."
          value={newNote}
          onChange={e => setNewNote(e.target.value)}
          style={{ width: '80%', padding: '5px', color:'black' }}
        />
        <button onClick={addNote} style={{ marginLeft: '5px' }}>Add</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '15px' }}>
        {notes.map(note => (
          <li key={note._id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#f9f9f9',
            borderRadius: '6px',
            padding: '5px 10px',
            marginBottom: '8px',
          }}>
            <span>{note.text}</span>
            <button
              onClick={() => deleteNote(note._id)}
              style={{
                background: '#ff6961',
                border: 'none',
                color: 'white',
                padding: '3px 7px',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
