
import React from 'react';

interface ImageCardProps {
    title: string;
    imageUrl: string | null;
    children?: React.ReactNode;
    onNewImage?: () => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ title, imageUrl, children, onNewImage }) => {
    
    const handleDownload = () => {
        if (!imageUrl) return;
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `generated-image-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    
    return (
        <div className="bg-slate-800/50 p-4 rounded-lg shadow-xl flex flex-col gap-4 border border-white/10">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-slate-200">{title}</h3>
                {imageUrl && title === "Generated Image" && (
                    <button onClick={handleDownload} className="flex items-center gap-2 bg-green-500 text-white py-1 px-3 rounded-md hover:bg-green-600 transition-colors text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" /><path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" /></svg>
                        Download
                    </button>
                )}
                 {onNewImage && (
                    <button onClick={onNewImage} className="flex items-center gap-2 bg-blue-500 text-white py-1 px-3 rounded-md hover:bg-blue-600 transition-colors text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M15.312 11.424a5.5 5.5 0 0 1-9.204-4.242 1.5 1.5 0 0 1 1.631-1.313 3.5 3.5 0 1 0 4.238 4.238 1.5 1.5 0 0 1-1.313 1.631 5.5 5.5 0 0 1-4.242-9.204 7 7 0 1 0 8.89 8.89Z" clipRule="evenodd" /></svg>
                        New Image
                    </button>
                )}
            </div>
            <div className="aspect-video bg-slate-900 rounded-md flex items-center justify-center relative overflow-hidden">
                {imageUrl ? (
                    <img src={imageUrl} alt={title} className="object-contain w-full h-full" />
                ) : (
                    <div className="text-slate-500">
                        {title === 'Original Image' ? 'No image selected.' : 'Your generated image will appear here.'}
                    </div>
                )}
                {children}
            </div>
        </div>
    );
};

export default ImageCard;
