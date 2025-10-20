import React from 'react';
import { PlusIcon, TrashIcon } from './icons';

interface LeftSidebarProps {
    onClearChat: () => void;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({ onClearChat }) => {
  const handleNewChat = () => {
    // In a real app, this would clear the chat state.
    // For this example, we'll just reload the page.
    window.location.reload();
  };

  const handleClearChatClick = () => {
      if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ cuộc trò chuyện không?')) {
          onClearChat();
      }
  };

  return (
    <aside className="w-64 p-4 bg-[#172133] border-r border-slate-700/50 flex flex-col gap-3">
      <button 
        onClick={handleNewChat}
        className="flex items-center justify-center w-full gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-slate-700/50 rounded-lg hover:bg-slate-600/50"
      >
        <PlusIcon className="w-5 h-5" />
        Trò chuyện mới
      </button>
       <button 
        onClick={handleClearChatClick}
        className="flex items-center justify-center w-full gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-red-800/50 rounded-lg hover:bg-red-700/50"
      >
        <TrashIcon className="w-5 h-5" />
        Xóa Trò Chuyện
      </button>
      {/* Future chat history could go here */}
    </aside>
  );
};

export default LeftSidebar;