
import React, { useState, useEffect } from 'react';
import { urlToGenerativePart } from '../utils/fileUtils';

const SAMPLE_IMAGE_URLS = [
    'https://picsum.photos/seed/design/800/600',
    'https://picsum.photos/seed/website/800/600',
];

interface SampleImagesProps {
    onImageSelect: (imageData: { url: string; mimeType: string }) => void;
    onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const SampleImages: React.FC<SampleImagesProps> = ({ onImageSelect, onFileUpload }) => {
    const [loading, setLoading] = useState(false);

    const handleSampleClick = async (url: string) => {
        setLoading(true);
        try {
            const { inlineData } = await urlToGenerativePart(url, 'image/jpeg');
            onImageSelect({ url: `data:${inlineData.mimeType};base64,${inlineData.data}`, mimeType: inlineData.mimeType });
        } catch (error) {
            console.error('Failed to load sample image:', error);
            alert('Could not load sample image. Please try again or upload your own.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="text-center p-8 bg-slate-800/50 rounded-lg border border-white/10">
            <h2 className="text-2xl font-bold mb-4">Start by Selecting an Image</h2>
            <p className="text-slate-400 mb-8">Choose one of our samples or upload your own to begin editing.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {SAMPLE_IMAGE_URLS.map((url, index) => (
                    <div key={index} className="relative group cursor-pointer" onClick={() => handleSampleClick(url)}>
                        <img src={url} alt={`Sample ${index + 1}`} className="rounded-lg w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
                            <span className="text-white text-lg font-semibold">Use this Image</span>
                        </div>
                    </div>
                ))}
            </div>

            {loading && <p className="my-4 text-yellow-300">Loading sample image...</p>}

            <div className="relative border-2 border-dashed border-slate-600 rounded-lg p-8 hover:border-yellow-400 transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                <p className="mt-2 block text-sm font-medium text-slate-300">
                    Or upload a file
                </p>
                <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={onFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
            </div>
        </div>
    );
};

export default SampleImages;
