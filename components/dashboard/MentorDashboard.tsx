import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { UserRole, type User } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ManageTasksModal from '../shared/ManageTasksModal';
import MonthlyAttendanceModal from '../shared/MonthlyAttendanceModal';
import { useAuth } from '../../hooks/useAuth';
import Spinner from '../ui/Spinner';

const MentorDashboard: React.FC = () => {
    const { user: mentorUser } = useAuth();
    const { users, loading, refreshData } = useData();
    const [managingTasksFor, setManagingTasksFor] = useState<User | null>(null);
    const [viewingAttendanceFor, setViewingAttendanceFor] = useState<User | null>(null);

    const students = users.filter(user => user.role === UserRole.Student && user.floor === mentorUser?.floor);

    const handleCloseModal = () => {
        setManagingTasksFor(null);
    };
    
    const handleSuccess = () => {
        refreshData();
    };

    const renderStudentsTable = () => (
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="border-b dark:border-gray-700">
                    <tr>
                        <th className="p-3">Name</th>
                        <th className="p-3">Points</th>
                        <th className="p-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map(student => (
                        <tr key={student.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td className="p-3 flex items-center">
                                <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full mr-3" />
                                {student.name}
                            </td>
                            <td className="p-3 font-semibold">{student.points}</td>
                            <td className="p-3 space-x-2">
                                <Button onClick={() => setManagingTasksFor(student)}>Manage Tasks</Button>
                                <Button variant="secondary" onClick={() => setViewingAttendanceFor(student)}>Manage Attendance</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    if (loading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;

    return (
        <div className="space-y-6">
            <Card borderColor="border-secondary-500">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">Student Management ({mentorUser?.floor})</h2>
                </div>
                 {students.length === 0 ? (
                    <p className="text-center text-gray-500 dark:text-gray-400 py-8">No students found for your floor.</p>
                ) : (
                    renderStudentsTable()
                )}
            </Card>
            {managingTasksFor && (
                <ManageTasksModal student={managingTasksFor} onClose={handleCloseModal} onSuccess={handleSuccess} />
            )}
            {viewingAttendanceFor && (
                <MonthlyAttendanceModal 
                    student={viewingAttendanceFor} 
                    onClose={() => setViewingAttendanceFor(null)} 
                    onSuccess={handleSuccess}
                />
            )}
        </div>
    );
};

export default MentorDashboard;