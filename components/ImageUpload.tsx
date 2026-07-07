import React, { useCallback } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  onImageSelected: (file: File) => void;
  previewUrl: string | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, previewUrl }) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelected(file);
    }
  }, [onImageSelected]);

  return (
    <div className="w-full">
      <label className="block text-sm font-semibold text-emerald-900 mb-2">
        1. Tải lên hình ảnh sản phẩm
      </label>
      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-emerald-100 border-dashed rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-all duration-300 bg-white relative overflow-hidden group shadow-sm">
        
        {previewUrl ? (
          <div className="relative w-full h-64 flex items-center justify-center">
             <img 
               src={previewUrl} 
               alt="Product Preview" 
               className="max-h-full max-w-full object-contain rounded-lg shadow-md"
             />
             <div className="absolute inset-0 bg-emerald-900 bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg backdrop-blur-sm">
                <span className="text-white font-medium bg-emerald-800 px-4 py-2 rounded-full border border-emerald-400 shadow-lg">
                  Nhấn để thay đổi ảnh
                </span>
             </div>
          </div>
        ) : (
          <div className="space-y-2 text-center py-8">
            <div className="mx-auto h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-inner">
                <UploadCloud className="h-8 w-8" />
            </div>
            <div className="flex text-sm text-gray-600 justify-center">
              <span className="relative cursor-pointer rounded-md font-bold text-emerald-700 hover:text-emerald-500 focus-within:outline-none transition-colors">
                <span>Tải ảnh lên</span>
              </span>
              <p className="pl-1 text-gray-500">hoặc kéo thả vào đây</p>
            </div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">PNG, JPG, GIF lên đến 10MB</p>
          </div>
        )}
        <input
          id="file-upload"
          name="file-upload"
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
          accept="image/*"
        />
      </div>
    </div>
  );
};