import React from 'react';
import { ImageFile } from '../types';

interface ImageUploaderProps {
  files: ImageFile[];
  setFiles: React.Dispatch<React.SetStateAction<ImageFile[]>>;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ files, setFiles }) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files).map(file => ({
        file: file,
        previewUrl: URL.createObjectURL(file),
      }));
      setFiles(prev => [...prev, ...newFiles]);
      // Reset input value to allow re-uploading the same file
      event.target.value = '';
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => {
        const newFiles = prev.filter((_, i) => i !== index);
        // Revoke object URL to prevent memory leaks
        URL.revokeObjectURL(prev[index].previewUrl);
        return newFiles;
    });
  };

  return (
    <div>
      <div className="flex items-center justify-center w-full">
        <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-600 border-dashed rounded-lg cursor-pointer bg-slate-800 hover:bg-slate-700 transition-colors">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-8 h-8 mb-4 text-slate-500" aria-hidden="true" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 20 16">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p className="mb-2 text-sm text-slate-400"><span className="font-semibold">Nhấn để tải lên</span> hoặc kéo thả</p>
            <p className="text-xs text-slate-500">PNG, JPG, WEBP</p>
          </div>
          <input id="dropzone-file" type="file" className="hidden" multiple onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
        </label>
      </div>

      {files.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mt-4">
          {files.map((imageFile, index) => (
            <div key={imageFile.previewUrl} className="relative group">
              <img src={imageFile.previewUrl} alt={`preview ${index}`} className="w-full h-24 object-cover rounded-md" />
              <div className="absolute top-1 left-1 bg-black/60 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                Ảnh {index + 1}
              </div>
              <button
                onClick={() => removeFile(index)}
                className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
              >
                &#x2715;
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
