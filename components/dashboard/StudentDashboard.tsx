import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useData } from '../../hooks/useData';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import Achievements from '../shared/Achievements';
import Confetti from '../shared/Confetti';
import TaskItem from './student/TaskItem';
import MonthlySubmissions from './student/MonthlySubmissions';
import Spinner from '../ui/Spinner';

const MILESTONE_POINTS = { Bronze: 500, Silver: 1500, Gold: 3000, Platinum: 5000 };
const milestones = Object.keys(MILESTONE_POINTS) as (keyof typeof MILESTONE_POINTS)[];

const StudentDashboard: React.FC = () => {
    const { user } = useAuth();
    const { activities, tasks, loading, refreshData, unlockedAchievement } = useData();
    const [showConfetti, setShowConfetti] = useState(false);

    const currentUser = useData().users.find(u => u.id === user?.id);
    const userTasks = tasks.filter(task => task.assignedTo === user?.id);

    useEffect(() => {
        if (unlockedAchievement) {
            setShowConfetti(true);
            const timer = setTimeout(() => setShowConfetti(false), 6000); // Let confetti run a bit longer
            return () => clearTimeout(timer);
        }
    }, [unlockedAchievement]);

    if (loading || !currentUser) {
        return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    }

    const currentPoints = currentUser.points;
    let nextMilestone: keyof typeof MILESTONE_POINTS | null = null;
    let prevMilestonePoints = 0;

    for (const m of milestones) {
        if (currentPoints < MILESTONE_POINTS[m]) {
            nextMilestone = m;
            const prevIndex = milestones.indexOf(m) - 1;
            if (prevIndex >= 0) {
                prevMilestonePoints = MILESTONE_POINTS[milestones[prevIndex]];
            }
            break;
        }
    }

    const nextMilestonePoints = nextMilestone ? MILESTONE_POINTS[nextMilestone] : currentPoints;
    const progressValue = currentPoints - prevMilestonePoints;
    const progressMax = nextMilestonePoints - prevMilestonePoints;
    
    const userActivities = activities.filter(act => act.userId === currentUser.id).slice(0, 5);

    return (
        <div className="space-y-6">
            {showConfetti && <Confetti />}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-secondary-500 to-accent-500 text-white flex flex-col justify-center items-center">
                     <h4 className="text-lg font-semibold text-white/80">Total Points</h4>
                     <p className="text-5xl font-bold bg-gradient-to-r from-white to-yellow-300 bg-clip-text text-transparent">{currentPoints.toLocaleString()}</p>
                </Card>
                <Card borderColor="border-primary-500" className="lg:col-span-3">
                    <h4 className="text-lg font-semibold text-gray-600 dark:text-gray-300">Progress to next milestone</h4>
                    <div className="flex items-center justify-between mt-2 mb-1">
                        <span className="text-sm font-medium">{nextMilestone ? `${nextMilestone} - ${nextMilestonePoints} pts` : "Max level reached!"}</span>
                        <span className="text-sm font-medium text-primary-600 dark:text-primary-400">{currentPoints} / {nextMilestonePoints}</span>
                    </div>
                    <ProgressBar value={progressValue} max={progressMax} />
                </Card>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <MonthlySubmissions />
                    <Card title="My Assigned Tasks" borderColor="border-secondary-400">
                        {userTasks.length > 0 ? (
                            <div className="space-y-4">
                                {userTasks.map(task => (
                                    <TaskItem key={task.id} task={task} onTaskUpdate={refreshData} />
                                ))}
                            </div>
                        ) : (
                             <p className="text-gray-500 dark:text-gray-400">You have no tasks assigned. Great job!</p>
                        )}
                    </Card>
                </div>

                <div className="lg:col-span-1 space-y-6">
                    <Achievements achievements={currentUser.achievements} borderColor="border-accent-400" />
                    <Card title="Recent Activity" borderColor="border-gray-300">
                        {userActivities.length > 0 ? (
                            <ul className="space-y-3">
                                {userActivities.map(act => (
                                    <li key={act.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                        <p className="text-sm">{act.description}</p>
                                        <span className="font-bold text-success-500 text-sm">+{act.points} pts</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 dark:text-gray-400">No recent activity.</p>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;