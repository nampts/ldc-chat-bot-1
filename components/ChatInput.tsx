
import React, { useState, useRef } from 'react';
import { PlusIcon, ImageIcon, MicIcon } from './icons';

interface ChatInputProps {
  onSendMessage: (text: string, imageFile?: File) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (isLoading || (!text.trim() && !imageFile)) return;
    onSendMessage(text, imageFile || undefined);
    setText('');
    setImageFile(null);
    setImagePreview(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();
  
  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    // FIX: Corrected typo from `fileInputGRef` to `fileInputRef`.
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <div className="p-4 bg-[#172133]">
      <div className="relative bg-slate-800 border border-slate-700 rounded-xl p-2">
        {imagePreview && (
          <div className="p-2">
            <div className="relative inline-block">
               <img src={imagePreview} alt="Preview" className="h-20 w-auto rounded-md" />
               <button 
                  onClick={handleRemoveImage} 
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold"
               >
                 &times;
               </button>
            </div>
          </div>
        )}
        <div className="flex items-center">
            <div className="flex items-center gap-1 p-2">
                <button className="p-2 rounded-full hover:bg-slate-700 text-slate-400">
                    <PlusIcon className="w-5 h-5" />
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    accept="image/*"
                    className="hidden"
                />
                <button onClick={triggerFileSelect} className="p-2 rounded-full hover:bg-slate-700 text-slate-400">
                    <ImageIcon className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-full hover:bg-slate-700 text-slate-400">
                    <MicIcon className="w-5 h-5" />
                </button>
            </div>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                    }
                }}
                placeholder="Tôi đang chờ câu hỏi của bạn tại đây..."
                className="flex-1 bg-transparent focus:outline-none resize-none text-slate-200 placeholder-slate-500 h-10 max-h-40 p-2"
                rows={1}
                disabled={isLoading}
            />
            <button
                onClick={handleSend}
                disabled={isLoading || (!text.trim() && !imageFile)}
                className="ml-4 w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-lg disabled:bg-slate-600 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
            >
                {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                    'A'
                )}
            </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;