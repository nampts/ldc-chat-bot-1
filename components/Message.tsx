
import React from 'react';
import type { ChatMessage } from '../types';

interface MessageProps {
  message: ChatMessage;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center font-bold text-yellow-400">
          N
        </div>
      )}
      <div className={`max-w-xl p-4 rounded-xl ${isUser ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'}`}>
        <p className="font-bold mb-2">{isUser ? 'Bạn' : 'Nguyễn Phi Nam'}</p>
        {message.text && <p className="whitespace-pre-wrap">{message.text}</p>}
        {message.image && (
          <div className="mt-2">
            <img src={message.image} alt="User upload" className="max-w-xs rounded-lg" />
          </div>
        )}
        {message.modelImage && (
          <div className="mt-2">
            <img src={message.modelImage} alt="AI generated" className="max-w-xs rounded-lg" />
          </div>
        )}
      </div>
       {isUser && (
        <div className="w-10 h-10 rounded-full bg-slate-600 flex-shrink-0 flex items-center justify-center font-bold">
          Y
        </div>
      )}
    </div>
  );
};

export default Message;
