import { useState } from 'react';
import { ViewState } from '../App';
import { Zap, X } from 'lucide-react';

interface Props {
    onNavigate: (view: ViewState) => void;
}

export default function AuraScannerModal({ onNavigate }: Props) {
    const [isScanning, setIsScanning] = useState(false);

    const startScan = () => {
        setIsScanning(true);
        // 模拟 2.5 秒的AI处理流程
        setTimeout(() => {
            onNavigate('AuraResult');
        }, 2500);
    };

    return (
        <div className="absolute inset-0 z-40 bg-black/40 flex items-center justify-center backdrop-blur-sm p-6">
            <div className="bg-white w-full max-w-sm rounded-[24px] overflow-hidden shadow-2xl transform transition-all relative">
                {!isScanning && (
                    <button
                        onClick={() => onNavigate('ChatInfo')}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                    >
                        <X size={20} />
                    </button>
                )}

                {isScanning ? (
                    // 扫瞄动画区
                    <div className="p-8 flex flex-col items-center justify-center min-h-[300px]">
                        <div className="relative w-24 h-24 mb-6">
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full animate-ping opacity-30" />
                            <div className="absolute inset-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full animate-pulse opacity-50" />
                            <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center shadow-lg z-10">
                                <Zap size={32} className="text-purple-600" />
                            </div>
                            {/* 扫描线 */}
                            <div className="absolute inset-0 border border-purple-300 rounded-full" />
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_8px_rgba(168,85,247,0.8)] animate-[scan_1.5s_ease-in-out_infinite]" />
                        </div>
                        <h3 className="text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
                            Aura AI 正在降噪分拣中...
                        </h3>
                        <p className="text-sm text-gray-500 text-center animate-pulse">
                            正在提取并聚合价值资料<br />(HCI 课程群)
                        </p>
                    </div>
                ) : (
                    // 范围选择区
                    <div className="p-6">
                        <div className="w-12 h-12 bg-gradient-to-tr from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mb-4">
                            <Zap size={24} className="text-purple-600" />
                        </div>
                        <h2 className="text-[22px] font-bold text-gray-900 leading-tight mb-2">获取历史降噪资料</h2>
                        <p className="text-[14px] text-gray-500 mb-6">请选择 Aura AI 需要扫描的时间跨度</p>

                        <div className="flex flex-col gap-3 mb-8">
                            {['近 3 天', '近 1 周', '近 1 月'].map((range, idx) => (
                                <div key={idx} className={`px-4 py-3.5 rounded-xl border-2 flex items-center justify-between cursor-pointer transition-colors ${idx === 1 ? 'border-purple-500 bg-purple-50' : 'border-gray-100 bg-white'}`}>
                                    <span className={`font-medium ${idx === 1 ? 'text-purple-700' : 'text-gray-700'}`}>{range}</span>
                                    {idx === 1 && (
                                        <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                                            <div className="w-2 h-2 bg-white rounded-full" />
                                        </div>
                                    )}
                                    {idx !== 1 && (
                                        <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                                    )}
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={startScan}
                            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3.5 rounded-xl text-[16px] shadow-lg shadow-purple-500/30 active:scale-[0.98] transition-all"
                        >
                            开始智能筛选
                        </button>
                    </div>
                )}
            </div>

            <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
        </div>
    );
}
