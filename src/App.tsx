import { useState, useEffect } from 'react';
import { UserApp } from './views/UserApp';
import { AdminDashboard } from './views/AdminDashboard';
import { Settings } from 'lucide-react';

function App() {
  const [view, setView] = useState<'user' | 'admin'>('user');
  const [isDark, setIsDark] = useState(() => {
    // Respect stored preference or system preference
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {view === 'user' ? (
        <UserApp isDark={isDark} onToggleDark={() => setIsDark((d) => !d)} />
      ) : (
        <AdminDashboard
          isDark={isDark}
          onToggleDark={() => setIsDark((d) => !d)}
          onLogout={() => setView('user')}
        />
      )}

      {/* Admin toggle FAB */}
      {view === 'user' && (
        <button
          onClick={() => setView('admin')}
          className="fixed bottom-6 right-6 z-50 p-4 bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
          title="Switch to Admin Dashboard"
        >
          <Settings className="w-5 h-5" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap font-semibold pr-2">
            Owner Dashboard
          </span>
        </button>
      )}
    </div>
  );
}

export default App;
