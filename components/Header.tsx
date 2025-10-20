import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="flex items-center justify-between p-4 bg-[#172133] border-b border-slate-700/50">
            <div className="flex items-center">
                <h1 className="text-2xl font-bold">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                        LDC Design Chatbot
                    </span>
                </h1>
            </div>
            <nav className="flex items-center gap-2">
                <a href="https://zalo.me/0989729103" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm font-medium text-white bg-slate-700 rounded-full hover:bg-slate-600">Liên Hệ</a>
                <a href="#" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-red-500 rounded-full hover:opacity-90">Dịch Vụ</a>
                <a href="https://zalo.me/0989729103" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm font-medium text-white bg-green-500 rounded-full hover:bg-green-600">Zalo</a>
            </nav>
        </header>
    );
};

export default Header;