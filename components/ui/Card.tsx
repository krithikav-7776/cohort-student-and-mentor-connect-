import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    borderColor?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', title, borderColor }) => {
    const borderClass = borderColor ? `border-t-4 ${borderColor}` : '';
    return (
        <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md ${borderClass} ${className} transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
            <div className="p-6">
                {title && <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">{title}</h3>}
                {children}
            </div>
        </div>
    );
};

export default Card;