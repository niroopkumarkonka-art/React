import React, { useState } from 'react';

function CharacterCounter() {
  const [text, setText] = useState('');

  const countCharacters = () => {
    return text.length;
  };

  const countWords = () => {
    if (text.trim() === '') return 0;
    return text.trim().split(/\s+/).length;
  };

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>📝 Character Counter</h2>
        <p style={styles.description}>Real-time text statistics tracker</p>
      </div>
      
      <div style={styles.inputSection}>
        <label style={styles.label}>✍️ Enter Your Text:</label>
        <textarea
          value={text}
          onChange={handleChange}
          style={styles.textarea}
          placeholder="Start typing and watch the counts update in real-time..."
        />
      </div>
      
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>🔤</div>
          <p style={styles.statLabel}>Characters</p>
          <p style={styles.statValue}>{countCharacters()}</p>
        </div>
        <div style={styles.divider}></div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>💬</div>
          <p style={styles.statLabel}>Words</p>
          <p style={styles.statValue}>{countWords()}</p>
        </div>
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
  },
  header: {
    marginBottom: '25px',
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
  inputSection: {
    marginBottom: '25px',
  },
  label: {
    display: 'block',
    marginBottom: '12px',
    fontWeight: '600',
    fontSize: '16px',
    color: '#333',
  },
  textarea: {
    width: '100%',
    height: '160px',
    padding: '15px',
    fontSize: '15px',
    borderRadius: '8px',
    border: '2px solid #e5e7eb',
    boxSizing: 'border-box',
    fontFamily: "'Segoe UI', sans-serif",
    resize: 'vertical',
    transition: 'border-color 0.3s',
    outline: 'none',
  },
  statsContainer: {
    display: 'flex',
    gap: '0',
    justifyContent: 'space-around',
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '30px',
    borderRadius: '10px',
    alignItems: 'center',
  },
  statCard: {
    textAlign: 'center',
    flex: 1,
  },
  statIcon: {
    fontSize: '32px',
    marginBottom: '10px',
  },
  divider: {
    width: '1px',
    height: '80px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  statLabel: {
    fontSize: '13px',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    fontWeight: '600',
  },
  statValue: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: 'white',
    margin: 0,
  },
};

export default CharacterCounter;
