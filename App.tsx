
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ImageUploader } from './components/ImageUploader';
import { OptionSelector } from './components/OptionSelector';
import { GeneratedImage } from './components/GeneratedImage';
import { LoadingSpinner } from './components/LoadingSpinner';
import { Icon } from './components/Icon';
import { HUG_STYLES, BACKGROUNDS } from './constants';
import { generateHuggingImage } from './services/geminiService';
import type { ImageFile } from './types';

const App: React.FC = () => {
  const [currentImage, setCurrentImage] = useState<ImageFile | null>(null);
  const [pastImage, setPastImage] = useState<ImageFile | null>(null);
  const [hugStyleId, setHugStyleId] = useState<string>(HUG_STYLES[0].id);
  const [backgroundId, setBackgroundId] = useState<string>(BACKGROUNDS[0].id);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!currentImage || !pastImage) {
      setError('Please upload both images.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    const selectedHugStyle = HUG_STYLES.find(s => s.id === hugStyleId)?.promptValue || '';
    const selectedBackground = BACKGROUNDS.find(b => b.id === backgroundId)?.promptValue || '';

    try {
      const result = await generateHuggingImage(currentImage, pastImage, selectedHugStyle, selectedBackground);
      setGeneratedImage(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [currentImage, pastImage, hugStyleId, backgroundId]);
  
  const handleReset = () => {
    setCurrentImage(null);
    setPastImage(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
  }

  const isButtonDisabled = isLoading || !currentImage || !pastImage;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="relative">
            {isLoading && <LoadingSpinner />}
            {!generatedImage ? (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <ImageUploader label="Your Current Self" onImageUpload={setCurrentImage} />
                        <ImageUploader label="Your Past Self" onImageUpload={setPastImage} />
                    </div>
                    <div className="p-6 bg-gray-800 rounded-xl space-y-6">
                        <OptionSelector
                            label="Choose a Hug Style"
                            options={HUG_STYLES}
                            selectedValue={hugStyleId}
                            onChange={setHugStyleId}
                        />
                        <OptionSelector
                            label="Choose a Background"
                            options={BACKGROUNDS}
                            selectedValue={backgroundId}
                            onChange={setBackgroundId}
                        />
                    </div>
                    
                    {error && (
                        <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative text-center">
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}

                    <div className="text-center pt-4">
                        <button
                            onClick={handleGenerate}
                            disabled={isButtonDisabled}
                            className={`w-full md:w-auto inline-flex items-center justify-center px-12 py-4 border border-transparent text-lg font-semibold rounded-full shadow-lg text-white transition-all duration-300 ${
                                isButtonDisabled
                                ? 'bg-gray-600 cursor-not-allowed'
                                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transform hover:scale-105'
                            }`}
                        >
                            Generate Your Hug
                        </button>
                    </div>
                </div>
            ) : (
                <div className="text-center">
                    <GeneratedImage imageSrc={generatedImage} originalFiles={{current: currentImage, past: pastImage}} />
                    <button
                        onClick={handleReset}
                        className="mt-8 inline-flex items-center justify-center px-8 py-3 border border-gray-600 text-base font-medium rounded-full text-gray-300 bg-gray-700 hover:bg-gray-600 transition-colors"
                    >
                        <Icon type="retry" className="h-5 w-5 mr-2" />
                        Create Another One
                    </button>
                </div>
            )}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
