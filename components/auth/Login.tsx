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
        <div className="min-h-screen flex items-center justify-center bg-transparent px-4 relative overflow-hidden">
             {/* Decorative Shapes */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-secondary-400/50 rounded-full filter blur-3xl opacity-50 animate-pulse"></div>
            <div className="absolute -bottom-24 -right-20 w-72 h-72 bg-accent-400/50 rounded-full filter blur-3xl opacity-50 animate-pulse animation-delay-4000"></div>

            <div className="max-w-md w-full space-y-8 z-10">
                <div>
                     <h1 className="text-5xl font-bold text-center mb-2 text-white drop-shadow-lg">
                        MindBloom
                    </h1>
                    <h2 className="text-center text-xl font-medium text-gray-200">
                        Sign in to your account
                    </h2>
                </div>
                <div className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-lg border border-white/30">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="email-address" className="sr-only">Email address</label>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300/50 bg-white/50 placeholder-gray-600 text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm"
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
                                    className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300/50 bg-white/50 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm"
                                    value={floor}
                                    onChange={(e) => setFloor(e.target.value)}
                                >
                                    {availableFloors.map(f => (
                                        <option key={f.id} value={f.name}>{f.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {error && <p className="text-red-200 bg-red-800/50 p-2 rounded-md text-sm text-center">{error}</p>}

                        <div>
                            <Button type="submit" className="w-full !py-3" disabled={loading}>
                                {loading ? 'Signing in...' : 'Sign in'}
                            </Button>
                        </div>
                    </form>
                </div>
                 <div className="mt-4 text-center text-sm text-white/80">
                    <p>For demonstration purposes, use quick logins:</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {ROLES.map(role => (
                            <button
                                key={role}
                                onClick={() => handleQuickLogin(role)}
                                className="font-semibold hover:underline"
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