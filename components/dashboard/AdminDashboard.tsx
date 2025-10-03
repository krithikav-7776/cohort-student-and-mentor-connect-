import React from 'react';
import { useData } from '../../hooks/useData';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';

const AdminDashboard: React.FC = () => {
    const { users, tasks, loading } = useData();

    if (loading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;

    const GradientText = ({children}: {children: React.ReactNode}) => (
        <span className="bg-gradient-to-r from-secondary-500 to-accent-500 bg-clip-text text-transparent">
            {children}
        </span>
    );

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-primary-700 dark:text-primary-300">Administrator Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <Card className="text-center" borderColor="border-secondary-500">
                    <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">Total Users</h3>
                    <p className="text-4xl font-bold"><GradientText>{users.length}</GradientText></p>
                </Card>
                 <Card className="text-center" borderColor="border-accent-500">
                    <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">Total Tasks</h3>
                    <p className="text-4xl font-bold"><GradientText>{tasks.length}</GradientText></p>
                </Card>
                 <Card className="text-center" borderColor="border-success-500">
                    <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">System Status</h3>
                    <p className="text-4xl font-bold text-success-500">Online</p>
                </Card>
            </div>

            <Card title="User Management" borderColor="border-primary-700">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b dark:border-gray-700">
                            <tr>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Role</th>
                                <th className="p-3">Floor</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="p-3 flex items-center">
                                        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full mr-3" />
                                        {user.name}
                                    </td>
                                    <td className="p-3">{user.email}</td>
                                    <td className="p-3">{user.role}</td>
                                    <td className="p-3">{user.floor}</td>
                                    <td className="p-3 space-x-2">
                                        <Button variant="secondary" className="text-xs px-2 py-1">Edit</Button>
                                        <Button variant="danger" className="text-xs px-2 py-1">Delete</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default AdminDashboard;