import { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Send, Loader2 } from 'lucide-react';

interface Props {
    onClose: () => void;
    onSearchComplete: (keyword: string) => void;
}

export default function AuraAssistantModal({ onClose, onSearchComplete }: Props) {
    const [inputValue, setInputValue] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [chatHistory, setChatHistory] = useState([
        { role: 'assistant', text: '你好！我是你的专属知识管家 Aura。你可以直接向我询问资料，例如找某个群里的通知、上周存的某个作业...' }
    ]);
    const inputRef = useRef<HTMLInputElement>(null);

    // 提升聚焦体验
    useEffect(() => {
        setTimeout(() => {
            inputRef.current?.focus();
        }, 300);
    }, []);

    const handleSend = () => {
        if (!inputValue.trim() || isProcessing) return;

        // 增加用户提问到对话
        const userText = inputValue;
        setChatHistory(prev => [...prev, { role: 'user', text: userText }]);
        setInputValue('');
        setIsProcessing(true);

        // 模拟搜索和思考延迟
        setTimeout(() => {
            setChatHistory(prev => [...prev, {
                role: 'assistant',
                text: `我已经帮你从【HCI人机交互】类别里，找到了关于大作业相关的资源，已为您高亮筛选显示。`
            }]);
            setIsProcessing(false);

            // 执行父级传递的检索完成回调，触发主界面的状态过滤
            onSearchComplete("HCI大作业要求");
        }, 1500);
    };

    return (
        <div className="absolute inset-x-0 bottom-0 z-50 bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] flex flex-col h-[70%] transform transition-transform duration-300 animate-[slideUp_0.3s_ease-out]">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100/60 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-inner">
                        <Sparkles className="text-white w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 text-[16px]">Aura 助手</h3>
                        <p className="text-[12px] text-gray-500">你的专属知识管家</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 active:bg-gray-100"
                >
                    <X size={18} />
                </button>
            </div>

            {/* 聊天记录容器 */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-gray-50/50">
                {chatHistory.map((msg, idx) => {
                    const isUser = msg.role === 'user';
                    return (
                        <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                            <div
                                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-[14px] leading-relaxed shadow-sm
                  ${isUser ? 'bg-[#0099ff] text-white rounded-tr-sm' : 'bg-white text-gray-800 border border-gray-100 rounded-tl-sm'}
                `}
                            >
                                {msg.text}
                            </div>
                        </div>
                    );
                })}

                {isProcessing && (
                    <div className="flex justify-start">
                        <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-tl-sm bg-white border border-gray-100 shadow-sm flex items-center gap-2">
                            <Loader2 size={16} className="text-purple-500 animate-spin" />
                            <span className="text-[14px] text-gray-500 font-medium bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse">正在全库语义检索...</span>
                        </div>
                    </div>
                )}
            </div>

            {/* 底部输入框 */}
            <div className="p-4 bg-white border-t border-gray-100 shrink-0 safe-area-bottom">
                <div className="flex gap-2">
                    <button className="whitespace-nowrap px-3 py-1.5 bg-purple-50 text-purple-600 rounded-full text-[12px] font-medium border border-purple-100"
                        onClick={() => setInputValue("找一下老师说的HCI大作业要求")}
                    >
                        "找一下老师说的HCI大作业要求"
                    </button>
                    <button className="whitespace-nowrap px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[12px] font-medium border border-blue-100"
                        onClick={() => setInputValue("上周我收藏的学习资料")}
                    >
                        "上周收藏的资料"
                    </button>
                </div>
                <div className="flex items-center gap-2 mt-3 bg-gray-50 rounded-2xl px-3 py-1 border border-gray-200 focus-within:border-purple-300 focus-within:bg-white transition-all shadow-inner">
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={e => setInputValue(e.target.value)}
                        placeholder="告诉 Aura 你想查些什么..."
                        className="flex-1 py-3 bg-transparent outline-none text-[15px]"
                        onKeyDown={e => {
                            if (e.key === 'Enter') handleSend();
                        }}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!inputValue.trim()}
                        className={`w-9 h-9 flex items-center justify-center rounded-xl transition-colors
               ${inputValue.trim() ? 'bg-[#0099ff] text-white shadow-md' : 'bg-gray-200 text-gray-400'}
             `}
                    >
                        <Send size={16} className="ml-0.5" />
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
