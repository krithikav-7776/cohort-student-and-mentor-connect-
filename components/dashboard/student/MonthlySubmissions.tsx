import React, { useState } from 'react';
import Card from '../../ui/Card';
import { useAuth } from '../../../hooks/useAuth';
import { useData } from '../../../hooks/useData';
import { TaskType, type Task } from '../../../types';
import Button from '../../ui/Button';
import { mockApi } from '../../../services/mockApi';

interface SubmissionItemProps {
    title: string;
    description: string;
    taskType: TaskType;
    points: number;
}

const SubmissionItem: React.FC<SubmissionItemProps> = ({ title, description, taskType, points }) => {
    const { user } = useAuth();
    const { tasks, refreshData } = useData();
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);

    const alreadySubmitted = tasks.find(t => t.assignedTo === user?.id && t.title === title);

    const handleSubmit = async () => {
        if (!user || !content) return;
        setLoading(true);
        try {
            await mockApi.createAndSubmitTask(user.id, { title, description, points, taskType }, content);
            refreshData();
            setContent('');
        } catch (error) {
            console.error(`Failed to submit ${title}`, error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setContent(e.target.files[0].name); // For mock, we just use the name
        }
    };
    
    const renderStatus = (status: Task['status']) => {
         const baseClasses = "text-xs font-semibold px-2 py-1 rounded-full";
        switch(status) {
            case 'Submitted':
                return <span className={`${baseClasses} bg-warning-200 text-warning-800 dark:bg-warning-500 dark:text-white`}>Submitted</span>;
            case 'Approved':
                 return <span className={`${baseClasses} bg-success-200 text-success-800 dark:bg-success-600 dark:text-success-100`}>Approved</span>;
            default:
                 return <span className={`${baseClasses} bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-200`}>{status}</span>;
        }
    }

    return (
        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-100">{title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{description} (+{points} pts)</p>
                </div>
                 {alreadySubmitted && renderStatus(alreadySubmitted.status)}
            </div>
            {!alreadySubmitted && (
                 <div className="flex space-x-2 mt-2 items-center">
                    {taskType === TaskType.LINK ? (
                         <input
                            type="url"
                            placeholder="https://example.com"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="flex-grow px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm dark:bg-gray-700 dark:text-gray-100"
                        />
                    ) : (
                         <input
                            type="file"
                            onChange={handleFileChange}
                            className="text-sm text-gray-500 file:mr-4 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
                        />
                    )}
                     <Button onClick={handleSubmit} disabled={loading || !content} className="text-xs px-2 py-1 flex-shrink-0">{loading ? '...' : 'Submit'}</Button>
                </div>
            )}
        </div>
    )
}


const MonthlySubmissions: React.FC = () => {

    const submissionTasks: SubmissionItemProps[] = [
        { title: "LeetCode Profile", description: "Submit your LeetCode profile link.", taskType: TaskType.LINK, points: 50 },
        { title: "GitHub Profile", description: "Submit your GitHub profile link for review.", taskType: TaskType.LINK, points: 50 },
        { title: "LinkedIn Article", description: "Upload a screenshot of your shared article.", taskType: TaskType.FILE, points: 75 },
        { title: "LinkedIn Connections", description: "Upload proof of 5 new connections.", taskType: TaskType.FILE, points: 50 },
        { title: "Certification Proof", description: "Upload your course completion certificate.", taskType: TaskType.FILE, points: 100 },
    ];

    return (
        <Card title="Monthly Submissions">
            <div className="space-y-4">
                {submissionTasks.map(task => (
                    <SubmissionItem key={task.title} {...task} />
                ))}
            </div>
        </Card>
    );
};

export default MonthlySubmissions;