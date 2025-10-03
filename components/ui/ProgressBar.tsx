import React from 'react';

interface ProgressBarProps {
    value: number;
    max: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, max }) => {
    const percentage = max > 0 ? (value / max) * 100 : 0;
    const displayPercentage = Math.round(percentage);

    return (
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden relative">
            <div
                className="bg-gradient-to-r from-primary-400 to-secondary-500 h-4 rounded-full transition-all duration-500 ease-out flex items-center justify-end pr-2 relative overflow-hidden animate-shine"
                style={{ width: `${percentage}%` }}
            >
               {percentage > 15 && (
                    <span className="text-white text-xs font-bold z-10">
                        {displayPercentage}%
                    </span>
               )}
            </div>
        </div>
    );
};

export default ProgressBar;