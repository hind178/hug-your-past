
import React from 'react';

const MESSAGES = [
    "AI is traveling back in time...",
    "Stitching pixels into memories...",
    "Creating your special moment...",
    "Warming up the nostalgia engine...",
    "This might take a minute, great moments take time.",
];

export const LoadingSpinner: React.FC = () => {
    const [message, setMessage] = React.useState(MESSAGES[0]);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);


  return (
    <div className="absolute inset-0 bg-gray-900 bg-opacity-80 flex flex-col justify-center items-center z-50 transition-opacity duration-300">
      <div className="w-16 h-16 border-4 border-t-4 border-gray-600 border-t-purple-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-white text-lg transition-opacity duration-500">{message}</p>
    </div>
  );
};
