
import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './hooks/useAuth';
import Login from './components/auth/Login';
import Layout from './components/layout/Layout';
import { DataProvider } from './contexts/DataContext';
import { useDarkMode } from './hooks/useDarkMode';

const AppContent: React.FC = () => {
    const { user } = useAuth();
    useDarkMode();

    if (!user) {
        return <Login />;
    }

    return (
        <DataProvider>
            <Layout />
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
