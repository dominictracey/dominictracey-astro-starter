import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const stored = localStorage.getItem('theme');
    const initialDark = stored ? stored === 'dark' : media.matches;
    setDark(initialDark);
    document.documentElement.classList.toggle('dark', initialDark);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  return (
    <button onClick={() => setDark(d => !d)} className="fixed bottom-4 right-4 rounded-full border px-3 py-2 text-sm opacity-80 hover:opacity-100">
      {dark ? '🌙' : '☀️'}
    </button>
  );
}
