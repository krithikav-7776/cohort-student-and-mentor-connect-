import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { UserRole } from '../../types';
import { ICONS } from '../../constants';

interface SidebarProps {
    activeView: string;
    setActiveView: (view: string) => void;
    isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isOpen }) => {
    const { user, logout } = useAuth();

    const navLinks = {
        [UserRole.Student]: [
            { name: 'Dashboard', icon: ICONS.dashboard },
            { name: 'Achievements', icon: ICONS.achievements },
        ],
        [UserRole.Mentor]: [
            { name: 'Dashboard', icon: ICONS.dashboard },
            { name: 'Students', icon: ICONS.users },
        ],
        [UserRole.Floorwing]: [
            { name: 'Dashboard', icon: ICONS.dashboard },
            { name: 'Leaderboard', icon: ICONS.leaderboard },
        ],
        [UserRole.Administrator]: [
            { name: 'Dashboard', icon: ICONS.dashboard },
            { name: 'Manage Users', icon: ICONS.users },
            { name: 'Manage Tasks', icon: ICONS.tasks },
        ],
    };

    const getLinks = () => {
        if (!user) return [];
        return navLinks[user.role] || [];
    };

    const NavLink = ({ name, icon }: { name: string; icon: React.ReactNode }) => {
        const isActive = activeView === name;
        return (
            <button
                onClick={() => setActiveView(name)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    isActive
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
            >
                {icon}
                <span className="ml-3">{name}</span>
            </button>
        );
    };

    return (
        <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-800 dark:bg-gray-900 text-white transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-200 ease-in-out`}>
            <div className="flex flex-col h-full">
                <div className="flex items-center justify-center h-16 border-b border-gray-700">
                    <h1 className="text-2xl font-bold">
                         <span className="bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400 bg-clip-text text-transparent">
                            MindBloom
                        </span>
                    </h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {getLinks().map((link) => (
                        <NavLink key={link.name} name={link.name} icon={link.icon} />
                    ))}
                </nav>
                <div className="p-4 border-t border-gray-700">
                    <button
                        onClick={logout}
                        className="w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-danger-600 hover:text-white transition-colors duration-200"
                    >
                        {ICONS.logout}
                        <span className="ml-3">Logout</span>
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;