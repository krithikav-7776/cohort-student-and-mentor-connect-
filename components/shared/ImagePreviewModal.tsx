import React from 'react';
import { ICONS } from '../../constants';

interface ImagePreviewModalProps {
    imageUrl: string;
    onClose: () => void;
}

const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({ imageUrl, onClose }) => {
    // Handle key press for accessibility
    React.useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-75 z-[60] flex items-center justify-center p-4 transition-opacity duration-300" 
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
        >
            <div 
                className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] p-2 relative transform transition-transform duration-300 scale-95" 
                onClick={e => e.stopPropagation()}
                // A simple animation on open
                style={{ transform: 'scale(1)' }}
            >
                <button 
                    onClick={onClose} 
                    className="absolute -top-3 -right-3 bg-gray-800 text-white rounded-full p-2 z-10 hover:bg-danger-600 focus:outline-none focus:ring-2 focus:ring-white"
                    aria-label="Close image preview"
                >
                    {ICONS.close}
                </button>
                <div className="w-full h-full flex items-center justify-center">
                    <img src={imageUrl} alt="Submission Preview" className="max-w-full max-h-[85vh] object-contain rounded-md" />
                </div>
            </div>
        </div>
    );
};

export default ImagePreviewModal;
