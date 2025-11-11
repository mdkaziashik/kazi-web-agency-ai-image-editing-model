
import React, { useState, useCallback } from 'react';
import { editImage } from '../services/geminiService';
import { fileToGenerativePart } from '../utils/fileUtils';
import ImageCard from './ImageCard';
import SampleImages from './SampleImages';
import Loader from './Loader';

const ImageStudio: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<{ url: string; mimeType: string; } | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageSelect = useCallback((imageData: { url: string; mimeType: string; }) => {
        setOriginalImage(imageData);
        setGeneratedImage(null);
        setError(null);
    }, []);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            try {
                const { inlineData } = await fileToGenerativePart(file);
                handleImageSelect({ url: `data:${inlineData.mimeType};base64,${inlineData.data}`, mimeType: inlineData.mimeType });
            } catch (err) {
                setError('Failed to read the image file.');
                console.error(err);
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!originalImage || !prompt || isLoading) return;

        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);

        try {
            const base64Data = originalImage.url.split(',')[1];
            if (!base64Data) {
                throw new Error("Invalid base64 image data.");
            }
            const resultBase64 = await editImage(base64Data, originalImage.mimeType, prompt);
            if(resultBase64) {
                setGeneratedImage(`data:image/png;base64,${resultBase64}`);
            } else {
                throw new Error("The model did not return an image. Please try a different prompt.");
            }
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    const resetStudio = () => {
        setOriginalImage(null);
        setGeneratedImage(null);
        setPrompt('');
        setError(null);
        setIsLoading(false);
    };

    if (!originalImage) {
        return <SampleImages onImageSelect={handleImageSelect} onFileUpload={handleFileChange} />;
    }

    return (
        <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <ImageCard title="Original Image" imageUrl={originalImage.url} onNewImage={resetStudio}/>
                <ImageCard title="Generated Image" imageUrl={generatedImage}>
                    {isLoading && <Loader />}
                </ImageCard>
            </div>
            {error && <div className="bg-red-500/30 border border-red-500 text-red-200 p-4 rounded-lg text-center">{error}</div>}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 sticky bottom-4 bg-slate-800/80 backdrop-blur-sm p-4 rounded-lg border border-yellow-300/30 shadow-lg">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Add a retro filter, make it look like a watercolor painting..."
                    className="w-full p-3 rounded-md bg-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition duration-200 h-24 resize-none"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    className="w-full md:w-auto md:self-end bg-yellow-400 text-slate-900 font-bold py-3 px-8 rounded-md hover:bg-yellow-300 transition duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    disabled={!prompt || isLoading}
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating...
                        </>
                    ) : 'Generate'}
                </button>
            </form>
        </div>
    );
};

export default ImageStudio;
