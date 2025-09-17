import React from 'react';
import { GeneratedImage } from '../types';
import ImageCard from './ImageCard';

interface GalleryProps {
  isLoading: boolean;
  error: string | null;
  generatedImages: GeneratedImage[];
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center p-8">
        <svg className="animate-spin h-12 w-12 text-yellow-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <h3 className="text-lg font-semibold text-white">AI đang tạo 4 biến thể...</h3>
        <p className="text-sm text-slate-400">Vì tạo nhiều ảnh cùng lúc, quá trình này có thể mất một chút thời gian.</p>
    </div>
);

const EmptyState: React.FC = () => (
    <div className="text-center p-8 border-2 border-dashed border-slate-700 rounded-2xl">
        <h3 className="text-xl font-semibold text-white">Kết quả sẽ hiện ở đây</h3>
        <p className="text-slate-400 mt-2">Hoàn thành các bước bên trái và nhấn "Tạo 4 ảnh" để bắt đầu.</p>
    </div>
);


const Gallery: React.FC<GalleryProps> = ({ isLoading, error, generatedImages }) => {
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }

    if (error) {
      return (
        <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg">
          <h4 className="font-bold">Lỗi!</h4>
          <p>{error}</p>
        </div>
      );
    }

    if (generatedImages.length > 0) {
      return (
        <div>
          <h2 className="text-2xl font-bold mb-4 text-white">Kết quả</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {generatedImages.map((image, index) => (
              <ImageCard key={`${image.url.slice(-10)}-${index}`} image={image} />
            ))}
          </div>
        </div>
      );
    }

    return <EmptyState />;
  };

  return <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 min-h-[300px] flex items-center justify-center">{renderContent()}</div>;
};

export default Gallery;
