import React from 'react';
import { ViewState } from '../App';
import {
    X, Image as ImageIcon, Bookmark, Folder, Wallet,
    Crown, Shirt, RadioTower, Settings, Moon, CloudSun,
    Sparkles, Plus, Bell, ThumbsUp, QrCode
} from 'lucide-react';

interface Props {
    onNavigate: (view: ViewState) => void;
}

export default function UserProfile({ onNavigate }: Props) {
    return (
        <div className="flex flex-col h-full bg-[#f6f7f9] relative z-30 animate-[slideInLeft_0.3s_ease-out]">
            {/* 顶部操作区 */}
            <div className="flex justify-between items-center px-4 pt-12 pb-2 shrink-0">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-200/50 rounded-full text-[14px] text-gray-500 font-medium">
                    <span className="text-gray-400">📅</span> 打卡
                </button>
                <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-200/50 rounded-full text-[14px] text-gray-500 font-medium">
                        <span className="text-gray-400">😀</span> 状态
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center bg-gray-200/50 rounded-full">
                        <span className="text-gray-400 text-[18px]">👦</span>
                    </button>
                    <button
                        className="w-8 h-8 flex items-center justify-center bg-gray-200/50 rounded-full text-gray-400 active:bg-gray-200"
                        onClick={() => onNavigate('MessageList')}
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-20">
                {/* 个人资料卡 */}
                <div className="bg-white rounded-[20px] p-4 shadow-sm border border-gray-100 flex flex-col mb-4 mt-2">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex gap-3">
                            <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-100 shrink-0">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=mine" alt="user" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex flex-col">
                                <h2 className="text-[20px] font-bold text-gray-900 leading-tight">小狼人</h2>
                                <p className="text-[13px] text-gray-500 mt-0.5">I AM THE ONE</p>
                                <div className="flex items-center gap-0.5 mt-1.5">
                                    <span className="text-[16px]">👑</span>
                                    <span className="text-[#ffb800] text-[12px]">⭐</span>
                                    <span className="text-[#ffb800] text-[12px]">⭐</span>
                                    <span className="text-[#ffb800] text-[12px]">⭐</span>
                                </div>
                            </div>
                        </div>
                        <QrCode size={20} className="text-gray-400" />
                    </div>

                    <button className="self-start px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-[12px] text-gray-600 font-medium mb-4 flex items-center gap-1">
                        <Plus size={12} /> 添加标签
                    </button>

                    <div className="flex justify-between items-center text-[13px] text-gray-600 pt-3 border-t border-gray-50">
                        <div className="flex items-center gap-1">
                            <Plus size={14} className="text-gray-400" /> 创建 QQ 秀
                        </div>
                        <div className="flex items-center gap-4 text-gray-500">
                            <span className="flex items-center gap-1"><Bell size={14} /> 通知</span>
                            <span className="flex items-center gap-1"><ThumbsUp size={14} /> 9999+</span>
                        </div>
                    </div>
                </div>

                {/* 核心列表导航区 */}
                <div className="flex flex-col bg-white rounded-[20px] px-4 py-2 shadow-sm border border-gray-100">
                    <MenuItem icon={<ImageIcon size={20} className="text-gray-700" />} label="相册" />
                    <MenuItem icon={<Bookmark size={20} className="text-gray-700" />} label="收藏" />
                    <MenuItem icon={<Folder size={20} className="text-gray-700" />} label="文件" />
                    <MenuItem icon={<Wallet size={20} className="text-gray-700" />} label="钱包" />
                    <MenuItem icon={<Crown size={20} className="text-gray-700" />} label="会员中心" />

                    {/* 闪光空间独立高光入口 (Feature 3 核心) */}
                    <div
                        className="flex items-center justify-between py-4 border-b border-gray-50 active:bg-gray-50 cursor-pointer transition-colors relative"
                        onClick={() => onNavigate('SpaceHome')}
                    >
                        <div className="absolute inset-y-0 left-[-16px] w-1 bg-purple-500 rounded-r-md" />
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-inner">
                                <Sparkles size={16} className="text-white" />
                            </div>
                            <span className="text-[17px] font-bold text-gray-900 tracking-wide">闪光空间</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-[12px] text-purple-600 font-medium bg-purple-50 px-2 py-0.5 rounded-full">New Aura</span>
                            <ArrowRight />
                        </div>
                    </div>

                    <MenuItem icon={<Shirt size={20} className="text-gray-700" />} label="个性装扮" />
                    <MenuItem icon={<RadioTower size={20} className="text-gray-700" />} label="免流量" extraText="限时推广" hideBorder />
                </div>
            </div>

            {/* 底部浮动工具栏 */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#f6f7f9] flex justify-between items-center px-8 pb-safe shadow-[0_-10px_20px_rgba(246,247,249,0.9)] z-10 shrink-0">
                <div className="flex flex-col items-center justify-center text-gray-600 gap-1 cursor-pointer">
                    <Settings size={22} className="text-gray-700" />
                    <span className="text-[11px] font-medium">设置</span>
                </div>
                <div className="flex flex-col items-center justify-center text-gray-600 gap-1 cursor-pointer">
                    <Moon size={22} className="text-gray-700" />
                    <span className="text-[11px] font-medium">夜间</span>
                </div>
                <div className="flex flex-col items-center justify-center text-gray-600 gap-1 cursor-pointer">
                    <CloudSun size={22} className="text-gray-700" />
                    <div className="flex items-center gap-1">
                        <span className="text-[12px] font-bold">26°</span>
                        <span className="text-[11px] font-medium">深圳</span>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
        </div>
    );
}

const MenuItem = ({ icon, label, extraText, hideBorder }: { icon: React.ReactNode, label: string, extraText?: string, hideBorder?: boolean }) => (
    <div className={`flex items-center justify-between py-4 ${hideBorder ? '' : 'border-b border-gray-50'} active:bg-gray-50 transition-colors`}>
        <div className="flex items-center gap-3">
            <div className="w-8 flex justify-center text-gray-700">
                {icon}
            </div>
            <span className="text-[17px] text-gray-800">{label}</span>
        </div>
        <div className="flex items-center gap-1.5">
            {extraText && <span className="text-[13px] text-gray-400">{extraText}</span>}
            <ArrowRight />
        </div>
    </div>
);

const ArrowRight = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300">
        <path d="m9 18 6-6-6-6" />
    </svg>
);
