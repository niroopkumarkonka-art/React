import React from 'react';
import Counter from './Counter';
import CharacterCounter from './CharacterCounter';
import Stopwatch from './Stopwatch';

function App() {
  return (
    <div style={styles.appContainer}>
      <header style={styles.header}>
        <h1 style={styles.title}>⚛️ React Applications</h1>
        <p style={styles.subtitle}>Master Essential React Hooks & State Management</p>
      </header>
      
      <div style={styles.content}>
        <section style={styles.section}>
          <Counter />
        </section>
        
        <section style={styles.section}>
          <CharacterCounter />
        </section>
        
        <section style={styles.section}>
          <Stopwatch />
        </section>
      </div>
      
      <footer style={styles.footer}>
        <p>Built with React hooks: useState & useRef</p>
      </footer>
    </div>
  );
}

const styles = {
  appContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '30px 20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    textAlign: 'center',
    marginBottom: '50px',
    color: 'white',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    margin: '0 0 15px 0',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
  },
  subtitle: {
    fontSize: '18px',
    margin: '0',
    opacity: 0.95,
    fontWeight: '300',
    letterSpacing: '0.5px',
  },
  content: {
    maxWidth: '700px',
    margin: '0 auto',
  },
  section: {
    marginBottom: '30px',
  },
  footer: {
    textAlign: 'center',
    marginTop: '50px',
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: '14px',
  },
};

export default App;
