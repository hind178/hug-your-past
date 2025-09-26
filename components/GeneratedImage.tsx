
import React from 'react';
import { Icon } from './Icon';
import type { ImageFile } from '../types';

interface GeneratedImageProps {
  imageSrc: string;
  originalFiles: {
    current: ImageFile | null;
    past: ImageFile | null;
  }
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageSrc, originalFiles }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageSrc;
    const currentName = originalFiles.current?.name.split('.')[0] || 'current';
    const pastName = originalFiles.past?.name.split('.')[0] || 'past';
    link.download = `hug-your-past-${currentName}-${pastName}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    try {
        const response = await fetch(imageSrc);
        const blob = await response.blob();
        const file = new File([blob], 'hug-your-past.png', { type: blob.type });

        if (navigator.share && navigator.canShare({ files: [file] })) {
            await navigator.share({
                title: 'Hug Your Past',
                text: 'I just created this heartwarming image with the Hug Your Past app!',
                files: [file],
            });
        } else {
            alert('Sharing is not supported on your browser, but you can download the image!');
        }
    } catch (error) {
        console.error('Error sharing:', error);
        alert('Could not share the image. Please try downloading it instead.');
    }
  };


  return (
    <div className="w-full max-w-2xl mx-auto mt-8 bg-gray-800 p-4 rounded-xl shadow-2xl animate-fade-in">
        <h2 className="text-2xl font-bold text-center text-white mb-4">Your Moment Across Time</h2>
        <div className="aspect-square w-full rounded-lg overflow-hidden bg-gray-900">
            <img src={imageSrc} alt="Generated hug" className="w-full h-full object-contain" />
        </div>
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <button
                onClick={handleDownload}
                className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
            >
                <Icon type="download" className="h-5 w-5 mr-2" />
                Download
            </button>
            <button
                onClick={handleShare}
                className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-purple-100 bg-purple-600 hover:bg-purple-700 transition-colors"
            >
                <Icon type="share" className="h-5 w-5 mr-2" />
                Share
            </button>
        </div>
    </div>
  );
};
