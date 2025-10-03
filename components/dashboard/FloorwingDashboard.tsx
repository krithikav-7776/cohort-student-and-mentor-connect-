import React, { useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { useAuth } from '../../hooks/useAuth';
import { UserRole, type User } from '../../types';
import Card from '../ui/Card';
import Leaderboard from '../shared/Leaderboard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Spinner from '../ui/Spinner';

const FloorwingDashboard: React.FC = () => {
    const { user: floorwingUser } = useAuth();
    const { users, loading } = useData();

    const students = useMemo(() => users.filter(u => u.role === UserRole.Student), [users]);

    const myFloorStudents = useMemo(() => {
        return students.filter(student => student.floor === floorwingUser?.floor);
    }, [students, floorwingUser]);

    const floorPerformanceData = useMemo(() => {
        const floors: { [key: string]: { name: string; totalPoints: number; studentCount: number } } = {};
        
        students.forEach(student => {
            if (!floors[student.floor]) {
                floors[student.floor] = { name: student.floor, totalPoints: 0, studentCount: 0 };
            }
            floors[student.floor].totalPoints += student.points;
            floors[student.floor].studentCount++;
        });

        return Object.values(floors).map(floor => ({
            name: floor.name,
            'Average Points': floor.studentCount > 0 ? Math.round(floor.totalPoints / floor.studentCount) : 0,
        }));
    }, [students]);

    if (loading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-accent-600 dark:text-accent-400">Floor {floorwingUser?.floor} Overview</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Leaderboard users={myFloorStudents} title={`Top Students on ${floorwingUser?.floor}`} borderColor="border-accent-500" />
                <Card title="Floor Performance Comparison" borderColor="border-accent-500">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            data={floorPerformanceData}
                            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.3)" />
                            <XAxis dataKey="name" stroke="currentColor" />
                            <YAxis stroke="currentColor" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(31, 41, 55, 0.8)',
                                    borderColor: '#4b5563',
                                    color: '#f3f4f6'
                                }}
                            />
                            <Legend />
                            <Bar dataKey="Average Points" fill="#2563eb" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default FloorwingDashboard;