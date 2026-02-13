import React, { useState } from 'react';
import { LinkTreePage } from './pages/LinkTreePage';
import { AdminDashboard } from './pages/AdminDashboard';
import { Settings } from 'lucide-react';
import { ThemeProvider } from './contexts/ThemeContext';
export function App() {
  const [view, setView] = useState<'public' | 'admin'>('public');
  return (
    <ThemeProvider>
      {view === 'public' ?
      <LinkTreePage /> :

      <AdminDashboard onBack={() => setView('public')} />
      }

      {/* Floating Toggle Button */}
      {view === 'public' &&
      <button
        onClick={() => setView('admin')}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-gray-900/90 text-white backdrop-blur-md hover:bg-black transition-all duration-300 group shadow-lg hover:shadow-xl hover:-translate-y-1">

          <Settings
          size={18}
          className="text-gray-300 group-hover:text-white group-hover:rotate-90 transition-all duration-500" />

          <span className="text-sm font-medium">Admin</span>
        </button>
      }
    </ThemeProvider>);

}