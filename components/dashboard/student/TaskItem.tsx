import React, { useState } from 'react';
import { Task, TaskType } from '../../../types';
import { mockApi } from '../../../services/mockApi';
import Button from '../../ui/Button';

interface TaskItemProps {
    task: Task;
    onTaskUpdate: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onTaskUpdate }) => {
    const [submissionContent, setSubmissionContent] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!submissionContent) return;
        setLoading(true);
        try {
            await mockApi.submitTask(task.id, submissionContent);
            onTaskUpdate();
        } catch (error) {
            console.error('Failed to submit task:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setSubmissionContent(e.target.files[0].name);
        }
    };
    
    const renderStatusBadge = () => {
        const baseClasses = "text-xs font-semibold px-2 py-1 rounded-full";
        switch(task.status) {
            case 'Pending':
                return <span className={`${baseClasses} bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200`}>Pending</span>;
            case 'Submitted':
                return <span className={`${baseClasses} bg-warning-200 text-warning-800 dark:bg-warning-500 dark:text-white`}>Submitted</span>;
            case 'Approved':
                 return <span className={`${baseClasses} bg-success-200 text-success-800 dark:bg-success-600 dark:text-success-100`}>Completed</span>;
        }
    }

    const renderSubmissionArea = () => {
        if (task.status !== 'Pending') {
            return task.submission ? (
                 <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">You submitted: <em className="text-primary-500">{task.submission.content}</em></p>
            ) : null;
        }

        switch (task.taskType) {
            case TaskType.LINK:
                return (
                    <div className="flex space-x-2 mt-2">
                        <input
                            type="url"
                            placeholder="https://example.com"
                            value={submissionContent}
                            onChange={(e) => setSubmissionContent(e.target.value)}
                            className="flex-grow px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-gray-700 dark:text-gray-100"
                        />
                        <Button onClick={handleSubmit} disabled={loading || !submissionContent} className="text-xs px-2 py-1">{loading ? '...' : 'Submit'}</Button>
                    </div>
                );
            case TaskType.FILE:
                 return (
                    <div className="flex space-x-2 mt-2 items-center">
                        <input
                            type="file"
                            onChange={handleFileChange}
                            className="text-sm text-gray-500 file:mr-4 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
                        />
                        <Button onClick={handleSubmit} disabled={loading || !submissionContent} className="text-xs px-2 py-1">{loading ? '...' : 'Upload'}</Button>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-100">{task.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{task.description}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Due: {task.dueDate} | +{task.points} pts</p>
                </div>
                {renderStatusBadge()}
            </div>
            {renderSubmissionArea()}
        </div>
    );
};

export default TaskItem;