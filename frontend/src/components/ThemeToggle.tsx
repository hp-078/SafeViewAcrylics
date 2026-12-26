import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

// The inline script in index.html sets data-theme before the first paint
function readTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';
  const Icon = theme === 'light' ? Moon : Sun;

  const toggleTheme = () => {
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    setTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-wall"
      aria-label={`Switch to ${nextTheme} mode`}
    >
      <Icon size={22} aria-hidden="true" />
    </button>
  );
}
