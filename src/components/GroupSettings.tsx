
import { ViewState } from '../App';
import { ChevronLeft, Search, Users, Shield, Zap } from 'lucide-react';

interface Props {
    onNavigate: (view: ViewState) => void;
}

export default function GroupSettings({ onNavigate }: Props) {
    return (
        <div className="absolute inset-0 bg-gray-50 flex flex-col z-30">
            {/* 头部导航 */}
            <div className="flex items-center justify-between px-3 py-3 bg-white border-b border-gray-100 shrink-0">
                <div
                    className="flex items-center text-gray-700 active:opacity-50 transition-opacity"
                    onClick={() => onNavigate('Chat')}
                >
                    <ChevronLeft size={28} className="-ml-1 text-gray-600" />
                </div>
                <div className="font-medium text-[17px] text-black">聊天信息 (42)</div>
                <div className="w-8" /> {/* 占位平衡 */}
            </div>

            <div className="flex-1 overflow-y-auto">
                {/* 群成员简要 */}
                <div className="bg-white px-4 py-5 mb-2 shadow-sm">
                    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="flex flex-col items-center gap-1 shrink-0">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=member${i}`} alt="avatar" className="w-12 h-12 rounded-full" />
                                <span className="text-xs text-gray-500 w-12 text-center truncate">成员{i}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 flex justify-center py-2 text-[#0099ff] border border-blue-100 rounded-full text-sm font-medium">
                        查看全部群成员
                    </div>
                </div>

                {/* 群聊记录 */}
                <div className="bg-white px-4 py-3 mb-2 shadow-sm flex flex-col gap-4">
                    <div className="flex justify-between items-center text-[15px]">
                        <span className="text-gray-900">查找聊天记录</span>
                        <Search size={18} className="text-gray-400" />
                    </div>
                    <div className="h-px bg-gray-100" />
                    <div className="flex justify-between items-center text-[15px]">
                        <span className="text-gray-900">群精华</span>
                        <span className="text-gray-400 font-bold text-lg">&gt;</span>
                    </div>
                </div>

                {/* 设为置顶等 */}
                <div className="bg-white px-4 py-3 mb-2 shadow-sm flex justify-between items-center text-[15px]">
                    <span className="text-gray-900">置顶聊天</span>
                    {/* 模拟 Switch */}
                    <div className="w-12 h-6 bg-gray-200 rounded-full p-1 transition-colors">
                        <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                </div>

                {/* === 应用区：核心入口 === */}
                <div className="bg-white px-4 py-4 mb-8 shadow-sm">
                    <div className="text-gray-500 text-sm mb-4">群应用</div>
                    <div className="flex gap-6">
                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                                <Users size={24} className="text-[#0099ff]" />
                            </div>
                            <span className="text-[13px] text-gray-700">群签到</span>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center">
                                <Shield size={24} className="text-green-500" />
                            </div>
                            <span className="text-[13px] text-gray-700">群管家</span>
                        </div>

                        {/* Aura AI 徽章 */}
                        <div
                            className="flex flex-col items-center gap-2 cursor-pointer active:opacity-60 transition"
                            onClick={() => onNavigate('AuraScanner')}
                        >
                            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-md relative overflow-hidden">
                                <Zap size={24} className="text-white relative z-10 drop-shadow-sm" />
                                <div className="absolute inset-0 bg-white opacity-20 animate-pulse" />
                            </div>
                            <span className="text-[13px] font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                                闪光空间
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
