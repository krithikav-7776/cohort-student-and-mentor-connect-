import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../constants';
import Button from '../ui/Button';
import { mockApi } from '../../services/mockApi';
import { type Floor } from '../../types';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [floor, setFloor] = useState('Floor A');
    const [availableFloors, setAvailableFloors] = useState<Floor[]>([]);
    const { login, loading, error } = useAuth();

    useEffect(() => {
        mockApi.getFloors().then(floorsData => {
            setAvailableFloors(floorsData);
            if (floorsData.length > 0) {
                setFloor(floorsData[0].name);
            }
        });
    }, []);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email, floor);
    };

    const handleQuickLogin = (role: string) => {
        const quickLoginData = roleEmails[role];
        if (quickLoginData) {
            setEmail(quickLoginData.email);
            if (quickLoginData.floor) {
                setFloor(quickLoginData.floor);
            }
            login(quickLoginData.email, quickLoginData.floor);
        }
    }
    
    const roleEmails: Record<string, { email: string, floor?: string }> = {
        'Student': { email: 'alex.j@example.com', floor: 'Floor A' },
        'Mentor': { email: 'evelyn.r@example.com', floor: 'Floor A' },
        'Floorwing': { email: 'frank.c@example.com', floor: 'Floor A' }, // Floor not needed for login, but useful context
        'Administrator': { email: 'admin@example.com' }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-transparent px-4">
            <div className="max-w-md w-full space-y-8">
                <div>
                     <h1 className="text-4xl font-bold text-center mb-2">
                        <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">
                            MindBloom
                        </span>
                    </h1>
                    <h2 className="text-center text-2xl font-extrabold text-gray-900 dark:text-white">
                        Sign in to your account
                    </h2>
                </div>
                <form className="mt-8 space-y-6 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm space-y-4">
                        <div>
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="floor" className="sr-only">Floor</label>
                            <select
                                id="floor"
                                name="floor"
                                required
                                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm"
                                value={floor}
                                onChange={(e) => setFloor(e.target.value)}
                            >
                                {availableFloors.map(f => (
                                    <option key={f.id} value={f.name}>{f.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {error && <p className="text-danger-500 text-sm text-center">{error}</p>}

                    <div>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign in'}
                        </Button>
                    </div>
                </form>
                 <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                    <p>For demonstration purposes, use quick logins:</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {ROLES.map(role => (
                            <button
                                key={role}
                                onClick={() => handleQuickLogin(role)}
                                className="text-primary-600 dark:text-primary-400 hover:underline font-semibold"
                            >
                                Login as {role}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;