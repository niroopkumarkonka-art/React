import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🔢 Counter</h2>
        <p style={styles.description}>Manage state with useState hook</p>
      </div>
      
      <div style={styles.display}>
        <div style={styles.countBox}>
          <p style={styles.countLabel}>Current Count</p>
          <p style={styles.countValue}>{count}</p>
        </div>
      </div>
      
      <div style={styles.buttonGroup}>
        <button style={{...styles.button, ...styles.incrementBtn}} onClick={handleIncrement}>
          ➕ Increment
        </button>
        <button style={{...styles.button, ...styles.decrementBtn}} onClick={handleDecrement}>
          ➖ Decrement
        </button>
        <button style={{...styles.button, ...styles.resetBtn}} onClick={handleReset}>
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
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '40px',
    borderRadius: '10px',
    marginBottom: '30px',
  },
  countBox: {
    background: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
  },
  countLabel: {
    fontSize: '14px',
    color: '#666',
    margin: '0 0 10px 0',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: '600',
  },
  countValue: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#667eea',
    margin: '0',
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
    fontWeight: '600',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    flex: '1',
    minWidth: '120px',
  },
  incrementBtn: {
    backgroundColor: '#10b981',
  },
  decrementBtn: {
    backgroundColor: '#f59e0b',
  },
  resetBtn: {
    backgroundColor: '#6366f1',
  },
};

export default Counter;
