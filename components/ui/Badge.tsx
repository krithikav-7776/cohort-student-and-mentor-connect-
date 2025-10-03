import React from 'react';
import { Milestone } from '../../types';

interface BadgeProps {
    milestone: Milestone;
    children: React.ReactNode;
    className?: string;
}

const badgeColors: Record<Milestone, string> = {
    [Milestone.Bronze]: 'bg-yellow-500 text-white',
    [Milestone.Silver]: 'bg-gray-400 text-white',
    [Milestone.Gold]: 'bg-accent-500 text-white',
    [Milestone.Platinum]: 'bg-secondary-600 text-white',
};

const Badge: React.FC<BadgeProps> = ({ milestone, children, className = '' }) => {
    return (
        <span
            className={`px-3 py-1 text-sm font-semibold rounded-full ${badgeColors[milestone]} ${className}`}
        >
            {children}
        </span>
    );
};

export default Badge;