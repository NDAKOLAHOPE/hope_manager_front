import React from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../ui/Button';

function ThemeToggle() {
  const [isDark, setIsDark] = React.useState(
    document.documentElement.classList.contains('dark')
  );

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <Button variant="ghost" className="h-9" onClick={toggle}>
      {isDark ? 'Light' : 'Dark'}
    </Button>
  );
}

export default function AppShell({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-[260px_1fr] bg-zinc-50 dark:bg-zinc-950">
      <aside className="sticky top-0 h-screen border-r border-zinc-200/80 bg-white/60 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-900/30">
        <div className="px-5 py-4">
          <div className="text-sm font-semibold tracking-tight">NDAKOLA</div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            School Finance
          </div>
        </div>
        <nav className="px-3 space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block rounded-md px-3 py-2 text-sm ${
                isActive
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800'
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/payments"
            className={({ isActive }) =>
              `block rounded-md px-3 py-2 text-sm ${
                isActive
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800'
              }`
            }
          >
            Payments
          </NavLink>
        </nav>
        <div className="mt-auto px-5 py-4">
          <ThemeToggle />
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-10 border-b border-zinc-200/80 bg-white/60 backdrop-blur dark:border-zinc-800/70 dark:bg-zinc-900/30">
          <div className="px-6 py-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold">{title}</h2>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Live updates enabled
            </div>
          </div>
        </header>
        <main className="px-6 py-6">{children}</main>
      </div>
    </div>
  );
}

