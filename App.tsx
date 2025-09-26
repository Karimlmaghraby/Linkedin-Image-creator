
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import SelectInput from './components/SelectInput';
import ImageCard from './components/ImageCard';
import Spinner from './components/Spinner';
import { BACKGROUND_OPTIONS, STYLE_OPTIONS } from './constants';
import { generateLinkedInImages } from './services/geminiService';
import type { BackgroundOption, StyleOption, GeneratedImage } from './types';

const App: React.FC = () => {
  const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [background, setBackground] = useState<BackgroundOption>(BACKGROUND_OPTIONS[0].value);
  const [style, setStyle] = useState<StyleOption>(STYLE_OPTIONS[0].value);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setOriginalImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
      setGeneratedImages([]);
      setError(null);
    }
  };
  
  const handleGenerateClick = useCallback(async () => {
    if (!originalImageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const results = await generateLinkedInImages(originalImageFile, background, style);
      setGeneratedImages(results);
    } catch (err) {
        console.error(err);
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
        setError(`Failed to generate images. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [originalImageFile, background, style]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Controls Section */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-700">1. Upload Your Photo</h2>
              <FileUpload onChange={handleFileChange} />

              <h2 className="text-xl font-semibold text-gray-700 pt-4">2. Customize Your Headshot</h2>
              <SelectInput
                label="Background"
                value={background}
                onChange={(e) => setBackground(e.target.value as BackgroundOption)}
                options={BACKGROUND_OPTIONS}
              />
              <SelectInput
                label="Style"
                value={style}
                onChange={(e) => setStyle(e.target.value as StyleOption)}
                options={STYLE_OPTIONS}
              />
              
              <button
                onClick={handleGenerateClick}
                disabled={!originalImageFile || isLoading}
                className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out flex items-center justify-center shadow-md hover:shadow-lg"
              >
                {isLoading ? <Spinner /> : 'Generate My LinkedIn Photos'}
              </button>
            </div>
            
            {/* Original Image Preview */}
            <div className="flex flex-col items-center justify-center h-full">
              <ImageCard title="Your Photo" imageUrl={imagePreviewUrl} isEmpty={!imagePreviewUrl} emptyText="Upload a photo to begin" />
            </div>
          </div>
          
          {error && <div className="mt-8 p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg">{error}</div>}

        </div>
        
        {/* Results Section */}
        {(isLoading || generatedImages.length > 0) && (
             <div className="mt-12 text-center">
                 <h2 className="text-3xl font-bold text-gray-800 mb-8">Your AI-Generated Photos</h2>
                 {isLoading && (
                    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-lg">
                        <Spinner size="lg" />
                        <p className="mt-4 text-lg text-gray-600 animate-pulse">Generating your professional images... this may take a moment.</p>
                    </div>
                 )}
                 {!isLoading && generatedImages.length > 0 && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         {generatedImages.map(img => (
                             <ImageCard key={img.title} title={img.title} imageUrl={img.url} />
                         ))}
                     </div>
                 )}
             </div>
        )}

      </main>
    </div>
  );
};

export default App;
