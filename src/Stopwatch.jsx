import React, { useState, useRef } from 'react';

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
  };

  const handleStop = () => {
    if (isRunning) {
      setIsRunning(false);
      clearInterval(intervalRef.current);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setTime(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>⏱️ Stopwatch</h2>
        <p style={styles.description}>useRef for interval management</p>
      </div>
      
      <div style={styles.display}>
        <div style={styles.timeDisplay}>
          <p style={styles.timeText}>{formatTime(time)}</p>
          <p style={styles.timeLabel}>{isRunning ? '⏳ Running...' : '⏸️ Stopped'}</p>
        </div>
      </div>
      
      <div style={styles.buttonGroup}>
        <button
          style={{ ...styles.button, ...styles.startButton, opacity: isRunning ? 0.5 : 1 }}
          onClick={handleStart}
          disabled={isRunning}
        >
          ▶️ Start
        </button>
        <button
          style={{ ...styles.button, ...styles.stopButton, opacity: !isRunning ? 0.5 : 1 }}
          onClick={handleStop}
          disabled={!isRunning}
        >
          ⏹️ Stop
        </button>
        <button
          style={{ ...styles.button, ...styles.resetButton }}
          onClick={handleReset}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: 'white',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
    textAlign: 'center',
  },
  header: {
    marginBottom: '30px',
  },
  title: {
    fontSize: '28px',
    margin: '0 0 8px 0',
    color: '#333',
    fontWeight: '600',
  },
  description: {
    fontSize: '14px',
    color: '#666',
    margin: '0',
    fontWeight: '400',
  },
  display: {
    background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
    padding: '40px',
    borderRadius: '12px',
    marginBottom: '30px',
    boxShadow: 'inset 0 2px 5px rgba(0, 0, 0, 0.3)',
  },
  timeDisplay: {
    background: 'rgba(0, 0, 0, 0.3)',
    padding: '25px',
    borderRadius: '8px',
    border: '2px solid rgba(16, 185, 129, 0.3)',
  },
  timeText: {
    fontSize: '56px',
    fontWeight: 'bold',
    color: '#10b981',
    margin: '0 0 10px 0',
    fontFamily: "'Courier New', monospace",
    letterSpacing: '3px',
    textShadow: '0 0 20px rgba(16, 185, 129, 0.3)',
  },
  timeLabel: {
    fontSize: '14px',
    color: '#10b981',
    margin: '0',
    fontWeight: '500',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  button: {
    padding: '12px 24px',
    fontSize: '16px',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: '600',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    flex: '1',
    minWidth: '100px',
  },
  startButton: {
    backgroundColor: '#10b981',
  },
  stopButton: {
    backgroundColor: '#ef4444',
  },
  resetButton: {
    backgroundColor: '#8b5cf6',
  },
};

export default Stopwatch;
