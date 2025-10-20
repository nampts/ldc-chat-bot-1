import React from 'react';

const ServiceCard: React.FC<{ name: string; price: string }> = ({ name, price }) => (
    <a 
        href="https://zalo.me/0989729103" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="block bg-slate-700/50 p-3 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-[1.03] hover:bg-slate-600/50 hover:shadow-lg hover:shadow-cyan-500/10 border border-transparent hover:border-cyan-500/50"
    >
        <h4 className="font-semibold text-slate-100 text-sm">{name}</h4>
        <p className="text-xs text-yellow-400 mt-1 font-medium">{price}</p>
    </a>
);

const services = [
    { name: "Tài khoản Adobe bản quyền loại mới", price: "450K - 1 Máy" },
    { name: "Tài khoản Capcut chính chủ", price: "chỉ từ 450K - 1 Năm" },
    { name: "Tài khoản Remini chính chủ", price: "500K - 1 Năm" },
    { name: "AI phục chế hình ảnh", price: "450K - 1 Máy" },
    { name: "AI làm ảnh thẻ tự động, hàng loạt", price: "400K - 1 Máy" },
    { name: "Dịch vụ tương tác mạng xã hội", price: "Giá rẻ" },
];


const RightSidebar: React.FC = () => {
  return (
    <aside className="w-80 p-4 bg-[#111827] flex flex-col gap-6 overflow-y-auto">
        <a 
            href="https://zalo.me/0989729103" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full flex items-center justify-center p-3 text-md font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-cyan-500/30 transform hover:scale-105 transition-all duration-300 ease-in-out"
        >
            Liên hệ Zalo
        </a>

        <div className="p-[1px] bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-lg">
            <div className="bg-[#192339] p-4 rounded-md text-center">
                <h3 className="text-md font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400 mb-2">
                    Mời mình ly Cà Phê!
                </h3>
                <p className="text-sm text-slate-300 mb-4">
                    Nếu thấy có ích hãy mời mình 1 ly Caffe nhé!
                </p>
                <div className="bg-slate-800/60 p-3 rounded-md text-left text-sm space-y-2 border border-slate-700">
                    <div className="flex justify-between items-center">
                        <span className="font-medium text-slate-400">Ngân Hàng</span>
                        <span className="font-semibold text-slate-100">NCB</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="font-medium text-slate-400">STK</span>
                        <span className="font-semibold text-slate-100 font-mono">191730905068</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="font-medium text-slate-400">Chủ Tài Khoản</span>
                        <span className="font-semibold text-slate-100">Nguyễn Phi Nam</span>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                Dịch vụ nổi bật
            </h3>
            {services.map((service, index) => (
                <ServiceCard key={index} name={service.name} price={service.price} />
            ))}
        </div>
    </aside>
  );
};

export default RightSidebar;