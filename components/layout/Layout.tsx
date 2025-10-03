import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useAuth } from '../../hooks/useAuth';
import { UserRole } from '../../types';
import StudentDashboard from '../dashboard/StudentDashboard';
import MentorDashboard from '../dashboard/MentorDashboard';
import FloorwingDashboard from '../dashboard/FloorwingDashboard';
import AdminDashboard from '../dashboard/AdminDashboard';

const Layout: React.FC = () => {
    const { user } = useAuth();
    const [activeView, setActiveView] = useState('Dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const renderDashboard = () => {
        switch (user?.role) {
            case UserRole.Student:
                return <StudentDashboard />;
            case UserRole.Mentor:
                return <MentorDashboard />;
            case UserRole.Floorwing:
                return <FloorwingDashboard />;
            case UserRole.Administrator:
                return <AdminDashboard />;
            default:
                return <div>Welcome!</div>;
        }
    };
    
    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <Sidebar activeView={activeView} setActiveView={setActiveView} isOpen={sidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header toggleSidebar={toggleSidebar} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8 animate-fade-in">
                    {renderDashboard()}
                </main>
            </div>
            {sidebarOpen && <div onClick={toggleSidebar} className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"></div>}
        </div>
    );
};

export default Layout;