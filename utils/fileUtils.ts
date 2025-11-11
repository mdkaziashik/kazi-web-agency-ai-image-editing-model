
interface GenerativePart {
    inlineData: {
        data: string;
        mimeType: string;
    };
}

// Function to convert a File object to a base64-encoded string
const fileToB64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            // remove the "data:mime/type;base64," prefix
            resolve(result.split(',')[1]);
        };
        reader.onerror = (error) => reject(error);
    });
};

export const fileToGenerativePart = async (file: File): Promise<GenerativePart> => {
    const base64Data = await fileToB64(file);
    return {
        inlineData: {
            data: base64Data,
            mimeType: file.type,
        },
    };
};

export const urlToGenerativePart = async (url: string, mimeType: string): Promise<GenerativePart> => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to fetch image from URL: ${url}`);
    }
    const blob = await response.blob();
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
        reader.onloadend = () => {
            const base64data = (reader.result as string).split(',')[1];
            resolve({
                inlineData: {
                    data: base64data,
                    mimeType: mimeType,
                }
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};
