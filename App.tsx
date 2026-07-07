
import React, { useState } from 'react';
import { Film, HelpCircle, ChevronDown, Sparkles, Info, AlertCircle, FlaskConical } from 'lucide-react';
import { ImageUpload } from './components/ImageUpload';
import { SelectionGroup } from './components/SelectionGroup';
import { ScriptDisplay } from './components/ScriptDisplay';
import { Category, Theme, MovementStyle, AspectRatio, Setting, VoiceAccent, GeneratedScript } from './types';
import { generateSalesScript, generateSceneImage } from './services/geminiService';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [category, setCategory] = useState<string>(Category.HOUSEHOLD);
  const [theme, setTheme] = useState<string>(Theme.HUMOROUS);
  const [setting, setSetting] = useState<string>(Setting.ARCH_PENTHOUSE);
  const [voiceAccent, setVoiceAccent] = useState<string>(VoiceAccent.NORTHERN);
  const [movementStyle, setMovementStyle] = useState<string>(MovementStyle.CINEMATIC_PAN);
  const [numberOfScenes, setNumberOfScenes] = useState<number>(5);
  const [aspectRatio, setAspectRatio] = useState<string>(AspectRatio.PORTRAIT);
  
  // New State for Custom Character Description
  const [customCharacterDesc, setCustomCharacterDesc] = useState<string>("");
  const [additionalDetails, setAdditionalDetails] = useState<string>("");
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [script, setScript] = useState<GeneratedScript | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (file: File) => {
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setScript(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!imageFile) {
      setError("Vui lòng tải lên hình ảnh sản phẩm trước.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setScript(null);

    try {
      // 1. Generate Text Script first
      const generatedScript = await generateSalesScript(
        imageFile, 
        category, 
        theme, 
        setting,
        voiceAccent,
        movementStyle, 
        numberOfScenes,
        additionalDetails,
        customCharacterDesc // Pass the custom description
      );
      
      // Set initial script without images
      const scriptWithLoadingState = {
        ...generatedScript,
        scenes: generatedScript.scenes.map(s => ({...s, isGeneratingImage: true}))
      };
      setScript(scriptWithLoadingState);
      setIsGenerating(false); // Stop main loading spinner

      // 2. Generate Images with Consistency Logic
      generateImagesForScript(generatedScript, imageFile, aspectRatio);

    } catch (err: any) {
      setError(err.message || "Đã xảy ra lỗi khi tạo kịch bản. Vui lòng thử lại.");
      setIsGenerating(false);
    }
  };

  const generateImagesForScript = async (currentScript: GeneratedScript, file: File, ratio: string) => {
    // IMPORTANT: To ensure character consistency, we must generate the first scene,
    // get that image, and then use it as a reference for all subsequent scenes.
    
    const updateSceneImage = (index: number, imageUrl: string) => {
      setScript(prev => {
        if (!prev) return null;
        const newScenes = [...prev.scenes];
        newScenes[index] = { 
          ...newScenes[index], 
          imageUrl: imageUrl,
          isGeneratingImage: false 
        };
        return { ...prev, scenes: newScenes };
      });
    };

    const scenes = currentScript.scenes;
    if (scenes.length === 0) return;

    // --- STEP 1: Generate Anchor Image (Scene 1) ---
    let firstSceneImage = "";
    try {
        firstSceneImage = await generateSceneImage(
            file, 
            currentScript.characterVisual, 
            scenes[0].visualDescription, 
            ratio, 
            null // No reference for the first image
        );
        updateSceneImage(0, firstSceneImage);
    } catch (e) {
        console.error("Failed to generate scene 1 image", e);
        // Even if scene 1 fails, mark it done so spinner stops
        setScript(prev => {
            if (!prev) return null;
            const newScenes = [...prev.scenes];
            newScenes[0] = { ...newScenes[0], isGeneratingImage: false };
            return { ...prev, scenes: newScenes };
        });
    }

    // --- STEP 2: Generate Remaining Scenes using Scene 1 as Reference ---
    const remainingScenes = scenes.slice(1);
    
    remainingScenes.map(async (scene, idx) => {
        const realIndex = idx + 1;
        try {
            const imageUrl = await generateSceneImage(
                file, 
                currentScript.characterVisual, 
                scene.visualDescription, 
                ratio, 
                firstSceneImage || null // Pass the generated face from Scene 1
            );
            updateSceneImage(realIndex, imageUrl);
        } catch (error) {
            console.error(`Failed to generate image for scene ${realIndex + 1}`, error);
            setScript(prev => {
               if (!prev) return null;
               const newScenes = [...prev.scenes];
               newScenes[realIndex] = { ...newScenes[realIndex], isGeneratingImage: false };
               return { ...prev, scenes: newScenes };
            });
        }
    });
  };

  const handleRegenerateSceneImage = async (sceneIndex: number) => {
    if (!imageFile || !script) return;

    setScript(prev => {
      if (!prev) return null;
      const newScenes = [...prev.scenes];
      newScenes[sceneIndex] = { ...newScenes[sceneIndex], isGeneratingImage: true, imageUrl: undefined };
      return { ...prev, scenes: newScenes };
    });

    try {
      // Determine Reference Image
      let referenceImage = null;
      if (sceneIndex > 0) {
         referenceImage = script.scenes[0].imageUrl || null;
      }

      const imageUrl = await generateSceneImage(
        imageFile,
        script.characterVisual,
        script.scenes[sceneIndex].visualDescription,
        aspectRatio,
        referenceImage
      );

      setScript(prev => {
        if (!prev) return null;
        const newScenes = [...prev.scenes];
        newScenes[sceneIndex] = { 
          ...newScenes[sceneIndex], 
          imageUrl: imageUrl,
          isGeneratingImage: false 
        };
        return { ...prev, scenes: newScenes };
      });

    } catch (error) {
      console.error(`Failed to regenerate image for scene ${sceneIndex + 1}`, error);
      setScript(prev => {
        if (!prev) return null;
        const newScenes = [...prev.scenes];
        newScenes[sceneIndex] = { ...newScenes[sceneIndex], isGeneratingImage: false }; 
        return { ...prev, scenes: newScenes };
      });
    }
  };

  const sceneOptions = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  const aspectRatioOptions = [
    { label: '9:16 (TikTok/Reels - Dọc)', value: AspectRatio.PORTRAIT },
    { label: '16:9 (Youtube/Web - Ngang)', value: AspectRatio.LANDSCAPE },
    { label: '1:1 (Vuông)', value: AspectRatio.SQUARE }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#064e3b] via-[#065f46] to-[#047857] font-sans text-gray-900 pb-20">
      <header className="bg-emerald-950/80 backdrop-blur-md shadow-lg border-b border-emerald-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 text-white p-2.5 rounded-xl shadow-lg shadow-amber-900/50">
              <Film className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 tracking-wide">
                LUXURY SCRIPT AI
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-xs text-emerald-300 font-medium tracking-widest uppercase">Professional Sales Content</p>
                <span className="text-[10px] bg-amber-400 text-emerald-950 font-black px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                  FREE MODE
                </span>
              </div>
            </div>
          </div>
          <a href="#" className="text-sm font-bold text-amber-400 hover:text-amber-200 transition-colors border border-amber-500/30 px-4 py-2 rounded-full hover:bg-emerald-900/50 flex items-center gap-2">
            <HelpCircle className="h-4 w-4" />
            Trợ giúp
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl shadow-emerald-950/50 border border-white/20 p-6">
              <h2 className="text-xl font-bold text-emerald-900 mb-6 flex items-center gap-3 border-b border-emerald-100 pb-4">
                <span className="w-8 h-8 rounded-full bg-emerald-900 text-amber-400 flex items-center justify-center text-sm font-bold shadow-sm">1</span>
                Thiết lập kịch bản
              </h2>

              <ImageUpload 
                onImageSelected={handleImageSelected} 
                previewUrl={imagePreview} 
              />
              
              <div className="mt-8 space-y-1">
                <SelectionGroup 
                  label="Chọn ngành hàng" 
                  stepNumber={2}
                  options={Object.values(Category)} 
                  selectedOption={category} 
                  onSelect={setCategory} 
                />

                <SelectionGroup 
                  label="Phong cách kịch bản" 
                  stepNumber={3}
                  options={Object.values(Theme)} 
                  selectedOption={theme} 
                  onSelect={setTheme} 
                />

                <SelectionGroup 
                  label="Bối cảnh quay (Setting)" 
                  stepNumber={4}
                  options={Object.values(Setting)} 
                  selectedOption={setting} 
                  onSelect={setSetting} 
                />

                <SelectionGroup 
                  label="Giọng đọc / Vùng miền" 
                  stepNumber={5}
                  options={Object.values(VoiceAccent)} 
                  selectedOption={voiceAccent} 
                  onSelect={setVoiceAccent} 
                />

                <SelectionGroup 
                  label="Phong cách chuyển động" 
                  stepNumber={6}
                  options={Object.values(MovementStyle)} 
                  selectedOption={movementStyle} 
                  onSelect={setMovementStyle} 
                />

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    7. Chọn số lượng phân cảnh
                  </label>
                  <div className="relative">
                    <select
                      value={numberOfScenes}
                      onChange={(e) => setNumberOfScenes(Number(e.target.value))}
                      className="block w-full pl-4 pr-10 py-3.5 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-xl bg-white shadow-sm appearance-none cursor-pointer text-gray-700 font-medium hover:border-emerald-400 transition-colors"
                    >
                      {sceneOptions.map((num) => (
                        <option key={num} value={num}>
                           {num} phân cảnh
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-emerald-600">
                      <ChevronDown className="h-5 w-5" />
                    </div>
                  </div>
                </div>

                {/* --- NEW: Custom Character Description --- */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    8. Mô tả nhân vật (Để đồng nhất khuôn mặt)
                  </label>
                  <textarea
                    value={customCharacterDesc}
                    onChange={(e) => setCustomCharacterDesc(e.target.value)}
                    placeholder="Mô tả kỹ: Nữ, 25 tuổi, tóc đen dài, mặc áo dài hồng, mặt trái xoan..."
                    className="block w-full px-4 py-3.5 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-xl bg-white shadow-sm text-gray-700 font-medium hover:border-emerald-400 transition-colors resize-y min-h-[100px]"
                  />
                  <p className="text-[10px] text-gray-500 mt-1 italic">* AI sẽ dùng mô tả này để giữ khuôn mặt giống nhau qua các cảnh.</p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    9. Tỷ lệ khung hình (Hình ảnh AI)
                  </label>
                  <div className="grid grid-cols-1 gap-3">
                    {aspectRatioOptions.map((option) => (
                      <div 
                        key={option.value}
                        onClick={() => setAspectRatio(option.value)}
                        className={`
                          cursor-pointer flex items-center p-3 rounded-xl border transition-all duration-200
                          ${aspectRatio === option.value 
                            ? 'bg-emerald-50 border-emerald-500 shadow-sm ring-1 ring-emerald-500' 
                            : 'bg-white border-gray-200 hover:border-emerald-300'
                          }
                        `}
                      >
                        <div className={`
                          w-5 h-5 rounded-full border flex items-center justify-center mr-3
                          ${aspectRatio === option.value ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300'}
                        `}>
                          {aspectRatio === option.value && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className={`text-sm font-medium ${aspectRatio === option.value ? 'text-emerald-900' : 'text-gray-700'}`}>
                          {option.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-emerald-900 mb-2">
                    10. Viết thêm chi tiết cho kịch bản (Tuỳ chọn)
                  </label>
                  <textarea
                    value={additionalDetails}
                    onChange={(e) => setAdditionalDetails(e.target.value)}
                    placeholder="Ví dụ: Nhấn mạnh khuyến mãi mua 1 tặng 1, giọng đọc vui tươi..."
                    className="block w-full px-4 py-3.5 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm rounded-xl bg-white shadow-sm text-gray-700 font-medium hover:border-emerald-400 transition-colors resize-y min-h-[80px]"
                  />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-emerald-100">
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !imageFile}
                  className={`
                    w-full py-4 px-6 rounded-xl font-bold text-white shadow-lg 
                    flex items-center justify-center gap-3 transition-all duration-300 transform
                    ${isGenerating || !imageFile 
                      ? 'bg-gray-400 cursor-not-allowed shadow-none grayscale' 
                      : 'bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 hover:-translate-y-1 shadow-amber-900/30'
                    }
                  `}
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin -ml-1 mr-3 h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                      Đang sáng tạo...
                    </>
                  ) : (
                    <>
                      <span className="uppercase tracking-wide font-bold">Khởi tạo kịch bản</span>
                      <Sparkles className="h-5 w-5" />
                    </>
                  )}
                </button>
                {!imageFile && (
                  <p className="text-center text-xs text-red-400 mt-3 font-medium bg-red-50 py-1 rounded">Vui lòng tải ảnh lên trước.</p>
                )}
              </div>
            </div>
            
            <div className="bg-emerald-800/60 backdrop-blur-sm rounded-2xl p-6 border border-emerald-700/50 shadow-lg">
              <h3 className="font-bold text-amber-400 mb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                <Info className="h-5 w-5" />
                Gợi ý chuyên gia
              </h3>
              <p className="text-sm text-emerald-100 leading-relaxed font-light">
                Hãy nhập mô tả nhân vật thật chi tiết (quần áo, tóc tai) ở mục 8 để AI giữ khuôn mặt nhân vật không bị thay đổi qua các cảnh.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            {error && (
              <div className="bg-red-900/80 border border-red-500/50 text-red-100 px-6 py-4 rounded-xl mb-6 flex items-start gap-3 backdrop-blur-sm shadow-lg">
                <AlertCircle className="h-6 w-6 shrink-0 text-red-400" />
                <p>{error}</p>
              </div>
            )}

            {script ? (
              <ScriptDisplay script={script} onRegenerateImage={handleRegenerateSceneImage} />
            ) : (
              <div className="h-full min-h-[600px] flex flex-col items-center justify-center bg-white/5 backdrop-blur-sm rounded-3xl border-2 border-dashed border-emerald-700/50 text-emerald-100/50 shadow-inner">
                <div className="w-28 h-28 bg-emerald-900/50 rounded-full flex items-center justify-center mb-6 ring-4 ring-emerald-800/30">
                  <FlaskConical className="h-12 w-12 text-emerald-500/70" />
                </div>
                <h3 className="text-xl font-bold text-emerald-200 mb-2">Chưa có kịch bản</h3>
                <p className="text-sm max-w-sm text-center text-emerald-300/70">
                  Sử dụng bảng điều khiển bên trái để thiết lập thông số và tạo ra siêu phẩm video của bạn.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
