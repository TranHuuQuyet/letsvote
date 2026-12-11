import { useState } from 'react';
import './App.css';
type HealthResponse = {
  status: string;
  service: string;
  timestampUtc: string;
};

export default function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);


async function handleCheckHealth() 
{
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5250/api/v1/health');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: HealthResponse = await response.json();
      setHealth(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
}

  return (
    <div>
      <h1>LetsVote</h1>
      <button onClick={handleCheckHealth} disabled={loading}>
        {loading ? 'Checking...' : 'Check API Health'}
      </button>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {health && (
        <div>
          <h2>Health Status</h2>  
        <p>Status: {health.status}</p>
        <p>Service: {health.service}</p>
        <p>Timestamp (Local): {new Date(health.timestampUtc).toLocaleString()}</p>
      </div>
      )}
    </div>
  );
}