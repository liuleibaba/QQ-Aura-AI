import { useState } from 'react';
import { ViewState } from '../App';
import { ChevronDown, FileText, Link, Bell, DownloadCloud, Sparkles } from 'lucide-react';

interface Props {
    onNavigate: (view: ViewState, params?: any) => void;
}

export default function AuraResultModal({ onNavigate }: Props) {
    const [selectedItems, setSelectedItems] = useState<string[]>(['f1', 'l1', 'n1']); // 默认全选抓取的高价值资料

    const toggleItem = (id: string) => {
        setSelectedItems(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    return (
        <div className="absolute inset-0 z-50 bg-white flex flex-col h-full animate-[slideUp_0.3s_ease-out]">
            {/* 自定义向下收起 Header */}
            <div className="flex items-center justify-center p-4 rounded-b-3xl bg-gradient-to-br from-indigo-50 to-purple-50 shrink-0 relative shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)]">
                <button
                    onClick={() => onNavigate('ChatInfo')}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/50 rounded-full active:bg-white/80"
                >
                    <ChevronDown size={24} className="text-gray-600" />
                </button>
                <div className="flex items-center gap-2">
                    <Sparkles size={20} className="text-purple-600" />
                    <h2 className="font-bold text-[18px] text-gray-900">Aura 提炼摘要</h2>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#F7F8FA] pb-24">
                {/* AI 生成总结 */}
                <div className="m-4 p-5 bg-white rounded-2xl shadow-sm border border-purple-100/50 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-400 to-purple-500" />
                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                        <span className="font-bold text-gray-900">AI 总结：</span>
                        近三天内群内主要关于<span className="text-purple-600">明天(星期四) 15:00</span>的<span className="text-purple-600">大作业中期汇报</span>。有一篇交互设计最新指南以及期末复习资料 PDF 极具价值，已为您剔除 14 条无用回复（“收到”、“谢谢”等）。
                    </p>
                </div>

                {/* 分类内容 */}
                <div className="px-4 flex flex-col gap-4">

                    {/* 通知类 */}
                    <div className="bg-white rounded-2xl p-0 overflow-hidden shadow-sm">
                        <div className="px-4 py-3 bg-red-50/50 flex items-center gap-2 border-b border-gray-50">
                            <Bell size={18} className="text-red-500" />
                            <span className="font-bold text-[15px] text-red-900">核心通知 (1)</span>
                        </div>
                        <div
                            className="px-4 py-4 flex gap-3 items-start cursor-pointer active:bg-gray-50"
                            onClick={() => toggleItem('n1')}
                        >
                            <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedItems.includes('n1') ? 'bg-purple-500 border-purple-500' : 'border-gray-300'}`}>
                                {selectedItems.includes('n1') && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                            </div>
                            <div>
                                <p className="text-[15px] text-gray-800 leading-snug">明天下午3:00要进行一下大作业中期汇报，请准时参加！</p>
                                <p className="text-[12px] text-gray-400 mt-1">来源：助教-小王 · 昨天 14:20</p>
                            </div>
                        </div>
                    </div>

                    {/* 文件类 */}
                    <div className="bg-white rounded-2xl p-0 overflow-hidden shadow-sm">
                        <div className="px-4 py-3 bg-blue-50/50 flex items-center gap-2 border-b border-gray-50">
                            <FileText size={18} className="text-blue-500" />
                            <span className="font-bold text-[15px] text-blue-900">优质文件 (1)</span>
                        </div>
                        <div
                            className="px-4 py-4 flex gap-3 items-center cursor-pointer active:bg-gray-50"
                            onClick={() => toggleItem('f1')}
                        >
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedItems.includes('f1') ? 'bg-purple-500 border-purple-500' : 'border-gray-300'}`}>
                                {selectedItems.includes('f1') && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                            </div>
                            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                                <span className="text-orange-500 font-bold text-[11px]">PDF</span>
                            </div>
                            <div className="flex flex-col min-w-0 flex-1">
                                <span className="font-medium text-[15px] text-gray-900 truncate">HCI期末复习资料.pdf</span>
                                <span className="text-[12px] text-gray-500 mt-0.5">2.4 MB · 昨天 15:10</span>
                            </div>
                        </div>
                    </div>

                    {/* 链接类 */}
                    <div className="bg-white rounded-2xl p-0 overflow-hidden shadow-sm">
                        <div className="px-4 py-3 bg-green-50/50 flex items-center gap-2 border-b border-gray-50">
                            <Link size={18} className="text-green-500" />
                            <span className="font-bold text-[15px] text-green-900">参考链接 (1)</span>
                        </div>
                        <div
                            className="px-4 py-4 flex gap-3 items-center cursor-pointer active:bg-gray-50"
                            onClick={() => toggleItem('l1')}
                        >
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedItems.includes('l1') ? 'bg-purple-500 border-purple-500' : 'border-gray-300'}`}>
                                {selectedItems.includes('l1') && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                            </div>
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                                <span className="text-gray-500 font-bold text-[14px]">🔗</span>
                            </div>
                            <div className="flex flex-col min-w-0 flex-1">
                                <span className="font-medium text-[15px] text-gray-900 truncate">交互设计指南 2026</span>
                                <span className="text-[12px] text-blue-500 mt-0.5 truncate">https://example.com/hci-guide</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* 底部悬浮操作区 */}
            <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-10 shrink-0 safe-area-bottom">
                <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[13px] text-gray-500">已选择 {selectedItems.length} 项有价值资产</span>
                        <span className="text-[15px] font-bold text-gray-900 mt-0.5">一键导入个人知识库</span>
                    </div>
                    <button
                        disabled={selectedItems.length === 0}
                        className={`px-6 py-3.5 rounded-full font-bold text-white flex items-center gap-2 shadow-lg transition-all
              ${selectedItems.length > 0
                                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 shadow-purple-500/30 active:scale-95'
                                : 'bg-gray-300 shadow-none'}`}
                        onClick={() => {
                            onNavigate('SpaceHome', {
                                action: 'import_success',
                                count: selectedItems.length
                            });
                        }}
                    >
                        <DownloadCloud size={20} />
                        导入闪光空间
                    </button>
                </div>
            </div>

            <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
        </div>
    );
}
