import { useEffect, useState } from 'react';
import { Card } from './Card';

const INITIAL_SECONDS = 25 * 60;

// Minuteur de concentration de 25 minutes
export function FocusTimer() {
  const [seconds, setSeconds] = useState(INITIAL_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [running]);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  function reset() {
    setRunning(false);
    setSeconds(INITIAL_SECONDS);
  }

  return (
    <Card title="Concentration">
      <div className="timer-row">
        <span className="timer-display">
          {minutes}:{secs}
        </span>
        <button
          type="button"
          className="btn"
          onClick={() => setRunning((prev) => !prev)}
        >
          {running ? 'Pause' : 'Démarrer'}
        </button>
        <button type="button" className="btn" onClick={reset}>
          Réinitialiser
        </button>
      </div>
    </Card>
  );
}