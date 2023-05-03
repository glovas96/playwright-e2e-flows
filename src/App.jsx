import { useEffect, useState } from 'react';

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('lab-token'));
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!token) return;
    fetch('/api/stats')
      .then((r) => r.json())
      .then(setStats)
      .catch(() => setStats({ error: true }));
  }, [token]);

  if (!token) {
    return (
      <form
        aria-label="login"
        onSubmit={(e) => {
          e.preventDefault();
          const user = e.currentTarget.user.value;
          if (user === 'demo') {
            localStorage.setItem('lab-token', 'ok');
            setToken('ok');
          }
        }}
      >
        <h1>login</h1>
        <label>
          user
          <input name="user" />
        </label>
        <button type="submit">enter</button>
      </form>
    );
  }

  return (
    <div>
      <h1>dashboard</h1>
      <p role="status">{stats ? `count: ${stats.count}` : 'loading stats…'}</p>
    </div>
  );
}