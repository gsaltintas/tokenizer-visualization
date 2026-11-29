import { useTheme } from '../../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button
      onClick={toggle}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="px-2 py-1 text-xs bg-white hover:bg-gray-100 text-gray-700 rounded border border-gray-200 shadow-sm transition-colors"
    >
      {dark ? '☀' : '☾'}
    </button>
  );
}
