import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { type User, type Task, TaskType } from '../../types';
import Button from '../ui/Button';
import { ICONS } from '../../constants';
import { mockApi } from '../../services/mockApi';
import { useAuth } from '../../hooks/useAuth';
import ImagePreviewModal from './ImagePreviewModal';

interface ManageTasksModalProps {
    student: User;
    onClose: () => void;
    onSuccess: () => void;
}

const ManageTasksModal: React.FC<ManageTasksModalProps> = ({ student, onClose, onSuccess }) => {
    const { user: mentor } = useAuth();
    const { tasks, users, showAchievementToast } = useData();
    const [loading, setLoading] = useState(false);
    const [previewingImage, setPreviewingImage] = useState<string | null>(null);
    
    // Form state for new task
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [points, setPoints] = useState(50);
    const [dueDate, setDueDate] = useState('');
    const [taskType, setTaskType] = useState<TaskType>(TaskType.GENERAL);

    const studentTasks = tasks.filter(t => t.assignedTo === student.id);

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!mentor) return;
        setLoading(true);
        try {
            const newTaskData = { title, description, points, dueDate, taskType, assignedTo: student.id };
            await mockApi.createTask(newTaskData, mentor.id);
            // Reset form
            setTitle('');
            setDescription('');
            setPoints(50);
            setDueDate('');
            setTaskType(TaskType.GENERAL);
            onSuccess(); // Refreshes data in parent
        } catch (error) {
            console.error("Failed to create task", error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleApproveTask = async (taskId: string) => {
        try {
            const { newAchievement } = await mockApi.approveTask(taskId);
            onSuccess();
            if (newAchievement) {
                showAchievementToast(newAchievement);
            }
        } catch (error) {
            console.error("Failed to approve task", error);
        }
    };

    const isImageFile = (filename: string = ''): boolean => {
        return /\.(jpe?g|png|gif|webp)$/i.test(filename);
    };

    return (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-3xl h-[90vh] flex flex-col">
                    <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center">
                        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">Manage Tasks for {student.name}</h3>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                            {ICONS.close}
                        </button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {/* List of existing tasks */}
                        <div>
                            <h4 className="text-lg font-semibold mb-2">Assigned Tasks ({studentTasks.length})</h4>
                            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                                {studentTasks.length > 0 ? studentTasks.map(task => {
                                    const assigner = users.find(u => u.id === task.assignedBy);
                                    const assignerName = assigner ? (assigner.id === student.id ? 'Self-submitted' : assigner.name) : 'System';
                                    return (
                                    <div key={task.id} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="font-bold">{task.title} ({task.points} pts)</p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{task.description}</p>
                                                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                                    Due: {task.dueDate} | Assigned by: <span className="font-medium">{assignerName}</span>
                                                </p>
                                                {task.submission && (
                                                    <div className="mt-2 text-sm">
                                                        <span className="font-semibold text-gray-700 dark:text-gray-300">Submission: </span>
                                                        {task.taskType === TaskType.LINK ? (
                                                            <a href={task.submission.content} target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:underline break-all inline-flex items-center">
                                                                <span>{task.submission.content}</span>
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                                            </a>
                                                        ) : isImageFile(task.submission.content) ? (
                                                            <div className="mt-1">
                                                                <button onClick={() => setPreviewingImage(`https://picsum.photos/seed/${task.id}/800/600`)} className="group relative focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-md">
                                                                    <img 
                                                                        src={`https://picsum.photos/seed/${task.id}/150/100`} 
                                                                        alt="Submission preview" 
                                                                        className="rounded-md border dark:border-gray-600 group-hover:opacity-75 transition-opacity"
                                                                    />
                                                                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-md">
                                                                        <span className="text-white text-xs font-bold">View Image</span>
                                                                    </div>
                                                                </button>
                                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{task.submission.content}</p>
                                                            </div>
                                                        ) : (
                                                            <a href="#" onClick={(e) => { e.preventDefault(); alert(`In a real application, this would open the file: ${task.submission?.content}`); }} className="text-primary-500 hover:underline break-all inline-flex items-center">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                                                <span>{task.submission.content}</span>
                                                            </a>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="text-right flex-shrink-0 ml-4">
                                                <p className={`font-semibold text-sm ${
                                                    task.status === 'Approved' ? 'text-success-500' :
                                                    task.status === 'Submitted' ? 'text-warning-500' : 'text-gray-500'
                                                }`}>{task.status}</p>
                                                {task.status === 'Submitted' && (
                                                    <Button onClick={() => handleApproveTask(task.id)} className="text-xs mt-1 px-2 py-1">Approve</Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    );
                                }) : <p className="text-gray-500 dark:text-gray-400">No tasks assigned yet.</p>}
                            </div>
                        </div>

                        {/* Create new task form */}
                        <div className="border-t dark:border-gray-700 pt-6">
                            <h4 className="text-lg font-semibold mb-4">Create New Task</h4>
                            <form onSubmit={handleCreateTask} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                                        <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full input-style" />
                                    </div>
                                    <div>
                                        <label htmlFor="points" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Points</label>
                                        <input type="number" id="points" value={points} onChange={e => setPoints(Number(e.target.value))} required className="mt-1 block w-full input-style" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                                    <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={2} className="mt-1 block w-full input-style"></textarea>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Due Date</label>
                                        <input type="date" id="dueDate" value={dueDate} onChange={e => setDueDate(e.target.value)} required className="mt-1 block w-full input-style" />
                                    </div>
                                    <div>
                                        <label htmlFor="taskType" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Task Type</label>
                                        <select id="taskType" value={taskType} onChange={e => setTaskType(e.target.value as TaskType)} required className="mt-1 block w-full input-style">
                                            {Object.values(TaskType).map(type => (
                                                <option key={type} value={type}>{type}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="flex justify-end">
                                    <Button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Task'}</Button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-b-lg flex justify-end">
                        <Button type="button" variant="secondary" onClick={onClose}>Close</Button>
                    </div>
                    <style>{`.input-style { border-radius: 0.375rem; border: 1px solid; width: 100%; padding: 0.5rem 0.75rem; font-size: 0.875rem; line-height: 1.25rem; } .dark .input-style { background-color: #374151; border-color: #4B5563; color: #F3F4F6; } .input-style:focus { outline: none; --tw-ring-color: #3b82f6; box-shadow: 0 0 0 2px var(--tw-ring-color); }`}</style>
                </div>
            </div>
            {previewingImage && (
                <ImagePreviewModal imageUrl={previewingImage} onClose={() => setPreviewingImage(null)} />
            )}
        </>
    );
};

export default ManageTasksModal;