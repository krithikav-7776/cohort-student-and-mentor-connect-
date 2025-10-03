import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'success';
    children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseClasses = 'px-4 py-2 rounded-md font-semibold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 hover:brightness-110';
    
    const variantClasses = {
        primary: 'bg-primary-600 hover:bg-primary-700 focus:ring-primary-500',
        secondary: 'bg-secondary-600 hover:bg-secondary-700 focus:ring-secondary-500 text-white',
        danger: 'bg-danger-600 hover:bg-danger-700 focus:ring-danger-500',
        success: 'bg-success-500 hover:bg-success-600 focus:ring-success-400',
    };

    return (
        <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;