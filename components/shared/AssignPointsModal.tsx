
import React, { useState } from 'react';
import { type User } from '../../types';
import Button from '../ui/Button';
import { ICONS } from '../../constants';
import { mockApi } from '../../services/mockApi';

interface AssignPointsModalProps {
    student: User;
    onClose: () => void;
    onSuccess: () => void;
}

const AssignPointsModal: React.FC<AssignPointsModalProps> = ({ student, onClose, onSuccess }) => {
    const [points, setPoints] = useState<number>(0);
    const [reason, setReason] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await mockApi.assignPoints(student.id, points, reason);
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
                <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">Assign Points to {student.name}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        {ICONS.close}
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-4">
                        <div>
                            <label htmlFor="points" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Points</label>
                            <input
                                type="number"
                                id="points"
                                value={points}
                                onChange={(e) => setPoints(parseInt(e.target.value) || 0)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-gray-700 dark:text-gray-100"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="reason" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Reason</label>
                            <input
                                type="text"
                                id="reason"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-gray-700 dark:text-gray-100"
                                placeholder="e.g., Excellent project submission"
                                required
                            />
                        </div>
                    </div>
                    <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-b-lg flex justify-end space-x-2">
                        <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                        <Button type="submit" disabled={loading}>{loading ? 'Assigning...' : 'Assign Points'}</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AssignPointsModal;
