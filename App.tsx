import React, { useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './hooks/useAuth';
import Login from './components/auth/Login';
import Layout from './components/layout/Layout';
import { DataProvider } from './contexts/DataContext';
import { useDarkMode } from './hooks/useDarkMode';
import AchievementToastContainer from './components/shared/AchievementToast';

const AppContent: React.FC = () => {
    const { user } = useAuth();
    useDarkMode();

    useEffect(() => {
        const body = document.body;
        if (!user) {
            body.classList.add('login-background');
        } else {
            body.classList.remove('login-background');
        }
        // Cleanup on component unmount
        return () => {
            body.classList.remove('login-background');
        };
    }, [user]);


    if (!user) {
        return <Login />;
    }

    return (
        <DataProvider>
            <Layout />
            <AchievementToastContainer />
        </DataProvider>
    );
};

const App: React.FC = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
};

export default App;