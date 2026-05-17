import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    return (
        <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-gray-700 transition">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
    );
}