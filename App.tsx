import React, { useState, useCallback } from 'react';
import { generateImageFromApi } from './services/geminiService';
import { ImageFile, GeneratedImage, Style, SelectOption } from './types';
import { ART_STYLES, CONTEXTS, OUTFITS, COMPOSITIONS, LIGHTINGS } from './constants';
import ControlPanel from './components/ControlPanel';
import Gallery from './components/Gallery';
import Header from './components/Header';
import HistoryPanel from './components/HistoryPanel';

const App: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<ImageFile[]>([]);
  const [prompt, setPrompt] = useState<string>('');
  const [selectedArtStyle, setSelectedArtStyle] = useState<Style>(ART_STYLES[0]);
  const [context, setContext] = useState<string>(CONTEXTS[0].value);
  const [outfit, setOutfit] = useState<string>(OUTFITS[0].value);
  const [composition, setComposition] = useState<string>(COMPOSITIONS[0].value);
  const [lighting, setLighting] = useState<string>(LIGHTINGS[0].value);
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [history, setHistory] = useState<GeneratedImage[]>([]);

  const handleGenerate = useCallback(async () => {
    if (uploadedFiles.length === 0) {
      setError('Vui lòng tải lên ít nhất một ảnh.');
      return;
    }
    if (!prompt.trim()) {
      setError('Vui lòng nhập mô tả (prompt).');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const fullPrompt = [
        selectedArtStyle.promptPrefix,
        prompt,
        context,
        outfit,
        composition,
        lighting,
      ].filter(Boolean).join(', ');

      const imageCount = 4;
      const generationPromises = Array(imageCount).fill(null).map(() => 
        generateImageFromApi(uploadedFiles, fullPrompt)
      );

      const results = await Promise.all(generationPromises);
      
      const newImages = results.flatMap(result => 
        result.images.map(img => ({ ...img, prompt: fullPrompt }))
      );
      
      setGeneratedImages(newImages);
      setHistory(prev => [...newImages, ...prev]);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định. Một hoặc nhiều yêu cầu tạo ảnh có thể đã thất bại.');
    } finally {
      setIsLoading(false);
    }
  }, [uploadedFiles, prompt, selectedArtStyle, context, outfit, composition, lighting]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 font-sans">
      <Header />
      <main className="container mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3">
            <ControlPanel
              uploadedFiles={uploadedFiles}
              setUploadedFiles={setUploadedFiles}
              prompt={prompt}
              setPrompt={setPrompt}
              selectedArtStyle={selectedArtStyle}
              setSelectedArtStyle={setSelectedArtStyle}
              context={context}
              setContext={setContext}
              outfit={outfit}
              setOutfit={setOutfit}
              composition={composition}
              setComposition={setComposition}
              lighting={lighting}
              setLighting={setLighting}
              isLoading={isLoading}
              onGenerate={handleGenerate}
            />
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <Gallery
              isLoading={isLoading}
              error={error}
              generatedImages={generatedImages}
            />
            <HistoryPanel history={history} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;