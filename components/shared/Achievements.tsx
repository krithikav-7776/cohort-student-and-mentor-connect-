import React from 'react';
import { type Achievement, Milestone } from '../../types';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

interface AchievementsProps {
    achievements: Achievement[];
    borderColor?: string;
}

const milestoneIcons: Record<Milestone, string> = {
    [Milestone.Bronze]: '🥉',
    [Milestone.Silver]: '🥈',
    [Milestone.Gold]: '🥇',
    [Milestone.Platinum]: '💎',
};

const milestoneColors: Record<Milestone, string> = {
    [Milestone.Bronze]: 'bg-yellow-100 dark:bg-yellow-900/50',
    [Milestone.Silver]: 'bg-gray-200 dark:bg-gray-700/50',
    [Milestone.Gold]: 'bg-accent-100 dark:bg-accent-900/50',
    [Milestone.Platinum]: 'bg-secondary-100 dark:bg-secondary-900/50',
}

const EmptyState = () => (
    <div className="text-center p-4">
        <svg className="mx-auto h-24 w-24 text-gray-300 dark:text-gray-600" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.5 16.5L6 13l1.41-1.41L9.5 13.67 16.59 6.59 18 8l-8.5 8.5z" fill="#4ade80" opacity="0.3"/>
            <path d="M17.3 6.3a.996.996 0 00-1.41 0L10 12.17l-1.89-1.88a.996.996 0 10-1.41 1.41l2.59 2.59c.39.39 1.02.39 1.41 0L17.3 7.7a.996.996 0 000-1.4z" fill="#15803d"/>
            <path d="M12 4a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" fill="#4ade80" opacity="0.3"/>
        </svg>
        <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-gray-100">No achievements yet</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Complete tasks to start earning achievements and blooming!</p>
    </div>
);


const Achievements: React.FC<AchievementsProps> = ({ achievements, borderColor = "border-accent-400" }) => {
    return (
        <Card title="My Achievements" borderColor={borderColor}>
            {achievements.length > 0 ? (
                <div className="space-y-3">
                    {achievements.map((ach) => (
                        <div key={ach.id} className={`flex items-center p-3 rounded-lg ${milestoneColors[ach.milestone]}`}>
                            <span className="text-3xl mr-4">{milestoneIcons[ach.milestone]}</span>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-800 dark:text-gray-100">{ach.name}</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{ach.description}</p>
                            </div>
                            <Badge milestone={ach.milestone}>{ach.milestone}</Badge>
                        </div>
                    ))}
                </div>
            ) : (
                <EmptyState />
            )}
        </Card>
    );
};

export default Achievements;