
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


const Achievements: React.FC<AchievementsProps> = ({ achievements, borderColor = "border-accent-400" }) => {
    return (
        <Card title="My Achievements" borderColor={borderColor}>
            {achievements.length > 0 ? (
                <div className="space-y-4">
                    {achievements.map((ach) => (
                        <div key={ach.id} className="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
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
                <p className="text-gray-500 dark:text-gray-400">No achievements yet. Keep up the great work!</p>
            )}
        </Card>
    );
};

export default Achievements;
