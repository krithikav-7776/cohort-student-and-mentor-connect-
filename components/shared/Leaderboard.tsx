
import React from 'react';
import { type User } from '../../types';
import Card from '../ui/Card';
import { ICONS } from '../../constants';

interface LeaderboardProps {
    users: User[];
    title: string;
    maxItems?: number;
    borderColor?: string;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ users, title, maxItems = 10, borderColor }) => {
    const sortedUsers = [...users]
        .filter(u => u.points > 0)
        .sort((a, b) => b.points - a.points)
        .slice(0, maxItems);
        
    const rankClasses = [
        'bg-accent-500 text-white',
        'bg-gray-400 text-white',
        'bg-yellow-600 text-white'
    ];

    return (
        <Card title={title} borderColor={borderColor}>
            <ul className="space-y-3">
                {sortedUsers.map((user, index) => {
                     const rankClass = rankClasses[index] || 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200';
                    return (
                        <li key={user.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-sm">
                            <div className="flex items-center">
                                <span className={`flex items-center justify-center h-8 w-8 rounded-full text-sm font-bold ${rankClass}`}>
                                    {index + 1}
                                </span>
                                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full ml-3 mr-4" />
                                <div>
                                    <p className="font-semibold text-gray-800 dark:text-gray-100">{user.name}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.floor}</p>
                                </div>
                            </div>
                            <div className="flex items-center font-bold text-primary-600 dark:text-primary-400">
                               {ICONS.points} <span className="ml-1">{user.points.toLocaleString()} pts</span>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </Card>
    );
};

export default Leaderboard;
