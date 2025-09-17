
import React from 'react';
import { GeneratedImage } from '../types';
import ImageCard from './ImageCard';

interface HistoryPanelProps {
  history: GeneratedImage[];
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history }) => {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4 text-white">Lịch sử</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {history.map((image, index) => (
          <ImageCard key={`${image.url.slice(-10)}-${index}`} image={image} />
        ))}
      </div>
    </div>
  );
};

export default HistoryPanel;
