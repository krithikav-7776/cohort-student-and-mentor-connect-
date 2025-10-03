import React, { useEffect, useState } from 'react';

const Confetti: React.FC = () => {
    // FIX: Replaced JSX.Element with React.ReactElement to fix "Cannot find namespace 'JSX'" error.
    const [pieces, setPieces] = useState<React.ReactElement[]>([]);

    useEffect(() => {
        const newPieces = Array.from({ length: 150 }).map((_, index) => {
            const style: React.CSSProperties = {
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 3 + 2}s`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: `hsl(${Math.random() * 360}, 70%, 50%)`,
                position: 'absolute',
                width: '10px',
                height: '10px',
                top: '-20px',
            };
            return <div key={index} className="confetti-piece" style={style}></div>;
        });
        setPieces(newPieces);
        
        const styleSheet = document.createElement("style");
        styleSheet.type = "text/css";
        styleSheet.innerText = `
            @keyframes fall {
                0% { transform: translateY(0vh) rotate(0deg); }
                100% { transform: translateY(110vh) rotate(720deg); }
            }
            .confetti-piece {
                animation: fall linear forwards;
            }
        `;
        document.head.appendChild(styleSheet);
        
        return () => {
             document.head.removeChild(styleSheet);
        };
    }, []);

    return <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 overflow-hidden">{pieces}</div>;
};

export default Confetti;
