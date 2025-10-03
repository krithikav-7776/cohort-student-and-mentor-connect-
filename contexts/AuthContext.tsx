
import React, { createContext, useState, useCallback, useMemo } from 'react';
import { type User } from '../types';
import { mockApi } from '../services/mockApi';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    error: string | null;
    login: (email: string, floor?: string) => Promise<void>;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const login = useCallback(async (email: string, floor?: string) => {
        setLoading(true);
        setError(null);
        try {
            const loggedInUser = await mockApi.login(email, floor);
            if (loggedInUser) {
                setUser(loggedInUser);
            } else {
                throw new Error("Invalid credentials or floor selection. Please try again.");
            }
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        setUser(null);
    }, []);

    const value = useMemo(() => ({
        user,
        loading,
        error,
        login,
        logout
    }), [user, loading, error, login, logout]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};