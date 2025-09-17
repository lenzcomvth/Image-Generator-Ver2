import React from 'react';
import { ImageFile, Style } from '../types';
import { ART_STYLES, CONTEXTS, OUTFITS, COMPOSITIONS, LIGHTINGS } from '../constants';
import ImageUploader from './ImageUploader';

interface ControlPanelProps {
  uploadedFiles: ImageFile[];
  setUploadedFiles: React.Dispatch<React.SetStateAction<ImageFile[]>>;
  prompt: string;
  setPrompt: (prompt: string) => void;
  selectedArtStyle: Style;
  setSelectedArtStyle: (style: Style) => void;
  context: string;
  setContext: (value: string) => void;
  outfit: string;
  setOutfit: (value: string) => void;
  composition: string;
  setComposition: (value: string) => void;
  lighting: string;
  setLighting: (value: string) => void;
  isLoading: boolean;
  onGenerate: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  uploadedFiles,
  setUploadedFiles,
  prompt,
  setPrompt,
  selectedArtStyle,
  setSelectedArtStyle,
  context,
  setContext,
  outfit,
  setOutfit,
  composition,
  setComposition,
  lighting,
  setLighting,
  isLoading,
  onGenerate,
}) => {
  const selectClassName = "w-full bg-slate-900 border border-slate-600 rounded-lg p-2.5 text-sm placeholder-slate-500 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors";

  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-6 sticky top-8">
      
      {/* 1. Image Uploader */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          1. Tải ảnh gốc
        </label>
        <ImageUploader files={uploadedFiles} setFiles={setUploadedFiles} />
      </div>

      {/* 2. Prompt Input */}
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
          2. Mô tả ý tưởng của bạn
        </label>
        <textarea
          id="prompt"
          rows={4}
          className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-sm placeholder-slate-500 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
          placeholder="Ví dụ: Giữ nguyên người ở Ảnh 1, thay đổi nền thành một bãi biển..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>

      {/* 3. Style Selection */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          3. Chọn phong cách nghệ thuật
        </label>
        <div className="grid grid-cols-3 gap-2">
          {ART_STYLES.map((style) => (
            <button
              key={style.name}
              onClick={() => setSelectedArtStyle(style)}
              className={`relative rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                selectedArtStyle.name === style.name
                  ? 'border-yellow-500 scale-105'
                  : 'border-transparent hover:border-slate-500'
              }`}
            >
              <img src={style.thumbnail} alt={style.name} className="w-full h-16 object-cover" />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-1">
                <span className="text-xs font-semibold text-white text-center">{style.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* 4. Detailed Customization */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          4. Tùy chỉnh chi tiết
        </label>
        <div className="flex flex-col gap-3">
          <select value={context} onChange={(e) => setContext(e.target.value)} className={selectClassName}>
            {CONTEXTS.map(opt => <option key={opt.name} value={opt.value}>{opt.name}</option>)}
          </select>
          <select value={outfit} onChange={(e) => setOutfit(e.target.value)} className={selectClassName}>
            {OUTFITS.map(opt => <option key={opt.name} value={opt.value}>{opt.name}</option>)}
          </select>
          <select value={composition} onChange={(e) => setComposition(e.target.value)} className={selectClassName}>
            {COMPOSITIONS.map(opt => <option key={opt.name} value={opt.value}>{opt.name}</option>)}
          </select>
          <select value={lighting} onChange={(e) => setLighting(e.target.value)} className={selectClassName}>
            {LIGHTINGS.map(opt => <option key={opt.name} value={opt.value}>{opt.name}</option>)}
          </select>
        </div>
      </div>


      {/* Generate Button */}
      <button
        onClick={onGenerate}
        disabled={isLoading || uploadedFiles.length === 0}
        className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-slate-900 font-bold py-3 px-4 rounded-lg hover:from-yellow-400 hover:to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Đang tạo ảnh...
          </>
        ) : (
          'Tạo 4 ảnh'
        )}
      </button>
    </div>
  );
};

export default ControlPanel;