import React, { useEffect, useState } from 'react';
import { useData } from '../../hooks/useData';
import { type Achievement, Milestone } from '../../types';

const milestoneIcons: Record<Milestone, string> = {
    [Milestone.Bronze]: '🥉',
    [Milestone.Silver]: '🥈',
    [Milestone.Gold]: '🥇',
    [Milestone.Platinum]: '💎',
};

interface AchievementToastProps {
    achievement: Achievement;
    onDismiss: () => void;
}

const AchievementToast: React.FC<AchievementToastProps> = ({ achievement, onDismiss }) => {
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        const timer = setTimeout(onDismiss, 5000);
        
        const interval = setInterval(() => {
            setProgress(prev => Math.max(0, prev - (100 / (5000 / 100))));
        }, 100);

        return () => {
            clearTimeout(timer);
            clearInterval(interval);
        };
    }, [onDismiss]);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 w-full max-w-sm border-l-4 border-accent-500 animate-fade-in-down overflow-hidden">
            <div className="flex items-start">
                <div className="flex-shrink-0 text-4xl mr-4">
                    {milestoneIcons[achievement.milestone]}
                </div>
                <div className="flex-1">
                    <p className="font-bold text-lg text-gray-800 dark:text-gray-100">Achievement Unlocked!</p>
                    <p className="text-gray-600 dark:text-gray-300">{achievement.name}</p>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 h-1 bg-accent-500/50" style={{ width: `${progress}%`, transition: 'width 100ms linear' }} />
        </div>
    );
};

const AchievementToastContainer: React.FC = () => {
    const { unlockedAchievement, clearUnlockedAchievement } = useData();

    if (!unlockedAchievement) {
        return null;
    }

    return (
        <div className="fixed top-5 right-5 z-[100]">
            <AchievementToast achievement={unlockedAchievement} onDismiss={clearUnlockedAchievement} />
        </div>
    );
};


export default AchievementToastContainer;
