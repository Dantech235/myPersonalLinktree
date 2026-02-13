import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Palette } from 'lucide-react';
import { Theme } from '../types';
const THEMES: {
  id: Theme;
  label: string;
  color: string;
}[] = [
{
  id: 'light',
  label: 'Light',
  color: '#f8f9ff'
},
{
  id: 'dark',
  label: 'Dark',
  color: '#1a1a2e'
},
{
  id: 'ocean',
  label: 'Ocean',
  color: '#e0f2fe'
},
{
  id: 'sunset',
  label: 'Sunset',
  color: '#fff1f2'
}];

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex items-center gap-2 bg-white/50 backdrop-blur-md p-1.5 rounded-full border border-white/20 shadow-sm">
      <div className="p-1.5 text-gray-400">
        <Palette size={14} />
      </div>
      <div className="flex gap-1">
        {THEMES.map((t) =>
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          className={`w-6 h-6 rounded-full border-2 transition-all duration-300 ${theme === t.id ? 'border-gray-900 scale-110' : 'border-transparent hover:scale-105'}`}
          style={{
            backgroundColor: t.color
          }}
          title={t.label}
          aria-label={`Select ${t.label} theme`} />

        )}
      </div>
    </div>);

}