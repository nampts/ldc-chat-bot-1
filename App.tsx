import React, { useState } from 'react';
import Header from './components/Header';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import ChatWindow from './components/ChatWindow';
import type { ChatMessage, ImageData } from './types';
import { generateResponse } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fileToGenerativePart = async (file: File): Promise<ImageData> => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      mimeType: file.type,
      data: await base64EncodedDataPromise,
    };
  };

  const handleSendMessage = async (text: string, imageFile?: File) => {
    if (!text && !imageFile) return;

    setIsLoading(true);

    let userImage: string | undefined = undefined;
    if (imageFile) {
        userImage = URL.createObjectURL(imageFile);
    }
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text,
      image: userImage
    };
    setMessages(prev => [...prev, userMessage]);
    
    try {
      const imageData = imageFile ? await fileToGenerativePart(imageFile) : undefined;
      const response = await generateResponse(text, imageData);
      
      const modelMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        modelImage: response.modelImage
      };
      setMessages(prev => [...prev, modelMessage]);

    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'Đã có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-screen font-sans bg-[#172133] text-slate-100 overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar onClearChat={handleClearChat} />
        <main className="flex-1 flex flex-col">
           <div className="flex items-center justify-between p-4 border-b border-slate-700">
                <p className="text-sm">
                    <span className="text-slate-400">LDC Design Chatbot |</span> Tôi là Nguyễn Phi Nam - Trợ lý đắc lực của...
                </p>
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                        </svg>
                        Chia sẻ kiến thức AI
                    </button>
                </div>
            </div>
          <ChatWindow messages={messages} isLoading={isLoading} onSendMessage={handleSendMessage} />
        </main>
        <RightSidebar />
      </div>
    </div>
  );
};

export default App;