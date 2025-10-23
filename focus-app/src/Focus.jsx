import React, { useEffect, useState, useRef } from 'react';

export default function Focus() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  // Fetch current timer value from backend
  const fetchTimer = async () => {
    const res = await fetch('http://localhost:4000/focus');
    const data = await res.json();
    setSeconds(data?.timer || 0);
  };

  // Save timer value to backend
  const saveTimer = async (time) => {
    await fetch('http://localhost:4000/focus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ timer: time })
    });
  };

  // Reset timer in backend
  const resetTimer = async () => {
    await fetch('http://localhost:4000/focus', { method: 'DELETE' });
    setSeconds(0);
  };

  const startTimer = () => {
    if (isRunning) return;
    setIsRunning(true);
    timerRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    saveTimer(seconds);
  };

  const reset = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    resetTimer();
  };

  useEffect(() => {
    fetchTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  // Format seconds → mm:ss
  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{
      padding: '20px',
      textAlign: 'center',
      border: '1px solid #ddd',
      borderRadius: '10px',
      margin: '10px',
      width: '250px'
    }}>
      <h3>🕓 Focus Timer</h3>
      <h1 style={{ fontSize: '2.5rem', margin: '10px 0' }}>{formatTime(seconds)}</h1>
      <div>
        {!isRunning ? (
          <button onClick={startTimer} style={{ margin: '5px' }}>Start</button>
        ) : (
          <button onClick={stopTimer} style={{ margin: '5px' }}>Pause</button>
        )}
        <button onClick={reset} style={{ margin: '5px' }}>Reset</button>
      </div>
    </div>
  );
}
