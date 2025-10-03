import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useDarkMode } from '../../hooks/useDarkMode';
import { ICONS } from '../../constants';

interface HeaderProps {
    toggleSidebar: () => void;
}

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
};

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
    const { user } = useAuth();
    const [theme, toggleTheme] = useDarkMode();
    const greeting = getGreeting();

    return (
        <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-30 border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Hamburger menu for mobile */}
                    <div className="md:hidden">
                        <button onClick={toggleSidebar} className="text-gray-500 dark:text-gray-400 focus:outline-none">
                             <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                    
                    <div className="hidden md:block">
                      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{greeting}, {user?.name.split(' ')[0]}!</h1>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => toggleTheme()}
                            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            {theme === 'dark' ? ICONS.sun : ICONS.moon}
                        </button>
                        
                        <div className="flex items-center">
                            <img className="h-10 w-10 rounded-full" src={user?.avatar} alt={user?.name} />
                            <div className="ml-3 hidden sm:block">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{user?.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{user?.role}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;