import React from 'react';

const Spinner: React.FC = () => {
    return (
        <div role="status" aria-label="Loading content">
            <svg
                width="64"
                height="64"
                viewBox="0 0 100 100"
                xmlns="http://www.w3.org/2000/svg"
                className="animate-spin"
                style={{ animationDuration: '3s' }}
            >
                <defs>
                    <linearGradient id="spinner-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--color-primary-400, #60a5fa)" />
                        <stop offset="100%" stopColor="var(--color-secondary-400, #a78bfa)" />
                    </linearGradient>
                </defs>
                <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="url(#spinner-gradient)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="283"
                    strokeDashoffset="212" // 75% of circumference
                />
                <style>{`
                  :root {
                    --color-primary-400: #60a5fa;
                    --color-secondary-400: #a78bfa;
                  }
                `}</style>
            </svg>
            <span className="sr-only">Loading...</span>
        </div>
    );
};

export default Spinner;
