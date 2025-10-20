import React, { useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import ChatInput from './ChatInput';
import Message from './Message';

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSendMessage: (text: string, imageFile?: File) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading, onSendMessage }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 p-6 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="text-center mt-20">
             <h2 className="text-3xl font-bold">Tôi là <span className="text-yellow-400">Nguyễn Phi Nam</span></h2>
             <p className="text-lg text-slate-300 mt-2">Bạn cần tôi giúp về vấn đề gì?</p>
             <p className="text-md text-slate-400 mt-4">Nhập tin nhắn bên dưới để bắt đầu một cuộc trò chuyện mới cùng tôi</p>
          </div>
        ) : (
          <div className="space-y-6">
            {messages.map(msg => (
              <Message key={msg.id} message={msg} />
            ))}
            {isLoading && (
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-slate-700 flex-shrink-0"></div>
                 <div className="animate-pulse text-slate-400">AI đang suy nghĩ</div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatWindow;