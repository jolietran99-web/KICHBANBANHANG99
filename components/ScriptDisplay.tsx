
import React, { useState } from 'react';
import { Check, Copy, User, Download, RefreshCw, Music, Printer, Image as ImageIcon } from 'lucide-react';
import { GeneratedScript } from '../types';

interface ScriptDisplayProps {
  script: GeneratedScript;
  onRegenerateImage?: (sceneIndex: number) => void;
}

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="text-xs font-medium text-amber-400 hover:text-amber-200 bg-emerald-900 hover:bg-emerald-800 px-3 py-1.5 rounded transition-colors flex items-center gap-1 border border-emerald-700"
      title="Sao chép prompt"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-green-400" />
          Đã chép
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          Copy
        </>
      )}
    </button>
  );
};

export const ScriptDisplay: React.FC<ScriptDisplayProps> = ({ script, onRegenerateImage }) => {
  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/20">
      {/* Header of script */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 px-8 py-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-amber-500 rounded-full opacity-10 blur-3xl"></div>
        <h2 className="text-3xl font-bold mb-3 text-amber-100 relative z-10">{script.title}</h2>
        <div className="flex flex-wrap gap-4 text-sm opacity-90 relative z-10 mb-4">
          <p className="bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-700/50">
            <span className="font-semibold text-amber-400">Concept:</span> {script.concept}
          </p>
          <p className="bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-700/50">
            <span className="font-semibold text-amber-400">Khán giả:</span> {script.targetAudience}
          </p>
        </div>
        {/* Character Profile Display */}
        <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 mt-4">
          <div className="flex items-start gap-3">
             <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
               <User className="h-6 w-6" />
             </div>
             <div>
               <h3 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">Nhân vật (Đồng nhất khuôn mặt)</h3>
               <p className="text-emerald-50 text-sm leading-relaxed italic">"{script.characterVisual}"</p>
             </div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-10 bg-gray-50/80">
        {script.scenes.map((scene, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg relative group hover:shadow-xl transition-shadow duration-300">
            <div className="absolute -top-4 -left-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold px-4 py-1.5 rounded-r-full rounded-tl-full shadow-md text-sm tracking-wide z-10">
              SCENE {scene.sceneNumber}
            </div>
            
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Side: Visuals & Image */}
              <div className="space-y-4">
                {/* AI Generated Image - UPDATED FOR FULL VISIBILITY */}
                <div className="w-full h-80 bg-gray-900 rounded-xl overflow-hidden border border-gray-800 shadow-inner relative flex items-center justify-center group/image">
                  {scene.imageUrl ? (
                    <>
                      <img 
                        src={scene.imageUrl} 
                        alt={`Scene ${scene.sceneNumber} Visualization`}
                        className="w-full h-full object-contain transition-transform duration-500" 
                        // Changed from object-cover to object-contain to see full image without cropping
                      />
                      {/* Image Action Buttons Overlay */}
                      <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover/image:opacity-100 transition-opacity duration-200">
                        {/* Download Button */}
                        <button 
                          onClick={() => scene.imageUrl && handleDownload(scene.imageUrl, `scene-${scene.sceneNumber}.png`)}
                          className="bg-black/70 hover:bg-black text-white p-2 rounded-full shadow-lg backdrop-blur-sm transition-transform hover:scale-110 border border-gray-600"
                          title="Tải ảnh xuống"
                        >
                          <Download className="h-5 w-5" />
                        </button>
                        
                        {/* Regenerate Button */}
                        {onRegenerateImage && (
                          <button 
                            onClick={() => onRegenerateImage(index)}
                            className="bg-black/70 hover:bg-black text-white p-2 rounded-full shadow-lg backdrop-blur-sm transition-transform hover:scale-110 border border-gray-600"
                            title="Tạo lại ảnh khác"
                          >
                            <RefreshCw className="h-5 w-5" />
                          </button>
                        )}
                      </div>
                    </>
                  ) : scene.isGeneratingImage ? (
                    <div className="text-center p-4">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400 mx-auto mb-2"></div>
                      <span className="text-xs text-emerald-400 font-medium animate-pulse">Đang vẽ hình minh họa...</span>
                    </div>
                  ) : (
                    <div className="text-center p-4 text-gray-500 flex flex-col items-center">
                       <ImageIcon className="h-10 w-10 mx-auto mb-2 opacity-50" />
                       <span className="text-xs mb-2">Lỗi tạo ảnh</span>
                       {onRegenerateImage && (
                          <button 
                            onClick={() => onRegenerateImage(index)}
                            className="text-xs text-amber-600 font-bold hover:text-amber-500 underline flex items-center gap-1"
                          >
                            <RefreshCw className="h-3 w-3" />
                            Thử lại
                          </button>
                       )}
                    </div>
                  )}
                  {scene.imageUrl && (
                    <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm pointer-events-none border border-white/10">
                      AI Generated
                    </div>
                  )}
                </div>

                <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest border-b border-emerald-100 pb-1">Hình ảnh (Visual)</h4>
                <p className="text-gray-700 text-sm leading-relaxed bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
                  {scene.visualDescription}
                </p>
                
                <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mt-2 border-b border-emerald-100 pb-1">Âm thanh (SFX)</h4>
                <div className="flex items-center space-x-3 text-sm text-gray-600 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                  <span className="bg-emerald-100 p-1.5 rounded-full text-emerald-600">
                    <Music className="h-4 w-4" />
                  </span>
                  <span className="italic">{scene.audioDescription}</span>
                </div>
              </div>

              {/* Right Side: Dialogue & Technical Prompts */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest border-b border-emerald-100 pb-1">Lời thoại (Dialogue)</h4>
                <div className="space-y-4">
                  {scene.dialogue.map((line, idx) => (
                    <div key={idx} className="flex gap-4 text-sm bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <span className="font-bold text-amber-700 whitespace-nowrap min-w-[70px] text-right uppercase text-xs pt-1">
                        {line.character}
                      </span>
                      <span className="text-gray-800 font-medium leading-relaxed">"{line.line}"</span>
                    </div>
                  ))}
                  {scene.dialogue.length === 0 && (
                    <p className="text-gray-400 italic text-sm p-4 text-center bg-gray-50 rounded-xl">Không có lời thoại</p>
                  )}
                </div>

                {/* AI Prompts Section - Moved inside Right Side for better balance */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="bg-[#1a2e26] rounded-xl p-5 shadow-inner border border-emerald-900/20">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-[10px] font-bold text-emerald-950 bg-amber-400 px-2 py-0.5 rounded shadow-sm">AI VIDEO PROMPTS</span>
                    </div>
                    
                    <div className="space-y-4">
                      {/* Veo3 Prompt */}
                      <div className="group">
                        <div className="flex justify-between items-end mb-1">
                          <span className="text-[10px] font-bold text-emerald-400 font-mono tracking-wider">VEO3 (8s)</span>
                          <CopyButton text={scene.veo3Prompt} />
                        </div>
                        <div className="bg-black/30 text-emerald-100/90 text-xs p-3 rounded-lg border border-emerald-800/50 font-mono leading-relaxed break-words whitespace-pre-wrap shadow-inner">
                          {scene.veo3Prompt}
                        </div>
                      </div>

                      {/* Sora2 Prompt */}
                      <div className="group">
                        <div className="flex justify-between items-end mb-1">
                          <span className="text-[10px] font-bold text-sky-400 font-mono tracking-wider">SORA2 (15s)</span>
                          <CopyButton text={scene.sora2Prompt} />
                        </div>
                        <div className="bg-black/30 text-sky-100/90 text-xs p-3 rounded-lg border border-sky-900/30 font-mono leading-relaxed break-words whitespace-pre-wrap shadow-inner">
                          {scene.sora2Prompt}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
      
      <div className="px-8 py-6 bg-white border-t border-gray-100 flex justify-end">
        <button 
          onClick={() => window.print()} 
          className="text-emerald-700 hover:text-emerald-900 text-sm font-bold flex items-center gap-2 uppercase tracking-wider px-4 py-2 hover:bg-emerald-50 rounded-lg transition-colors"
        >
          <Printer className="h-5 w-5" />
          In kịch bản
        </button>
      </div>
    </div>
  );
};
