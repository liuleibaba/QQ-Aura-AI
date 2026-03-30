import React, { useState, useRef } from 'react';
import { ViewState } from '../App';
import { ChevronLeft, Menu, Phone, Smile, PlusCircle, Copy, Forward, Star, Trash, CheckCircle, Quote, Languages, Crop, Sparkles, ChevronRight } from 'lucide-react';
import { messageData, WakeupItem } from '../mockData';
import GroupSettings from './GroupSettings';
import AuraScannerModal from './AuraScannerModal';
import AuraResultModal from './AuraResultModal';

interface Props {
    currentView: ViewState;
    onNavigate: (view: ViewState, params?: any) => void;
    setGlobalWakeupData: React.Dispatch<React.SetStateAction<WakeupItem[]>>;
}

export default function ChatWindow({ currentView, onNavigate, setGlobalWakeupData }: Props) {
    const [contextMenu, setContextMenu] = useState<{ msgId: string, x: number, y: number, isMe: boolean } | null>(null);
    const [showToast, setShowToast] = useState(false);

    // 用于精确瞄准汉堡菜单的靶心
    const menuRef = useRef<HTMLDivElement>(null);

    const handleInteraction = (e: React.MouseEvent, msgId: string, isMe: boolean) => {
        e.preventDefault();
        e.stopPropagation();
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        // 根据发件人确定水平基准点
        setContextMenu({
            msgId,
            x: isMe ? rect.right : rect.left,
            y: rect.top,
            isMe
        });
    };

    return (
        <div className="flex flex-col h-full bg-gray-50 relative z-20">
            {/* 头部导航 */}
            <div className="flex items-center justify-between px-3 py-3 bg-gray-50/90 backdrop-blur border-b border-gray-200 shrink-0 sticky top-0 z-10">
                <div
                    className="flex items-center text-gray-700 active:opacity-50 transition-opacity"
                    onClick={() => onNavigate('MessageList')}
                >
                    <ChevronLeft size={28} className="-ml-1 text-gray-600" />
                    <span className="text-base">消息</span>
                </div>
                <div className="font-medium text-[17px] text-black">HCI 课程群 (42)</div>
                <div className="flex items-center text-gray-600 gap-4">
                    <Phone size={22} className="opacity-0" /> {/* 占位以保持居中平衡，或者实际放置电话图标 */}
                    <div className="relative" ref={menuRef}>
                        <Menu
                            size={24}
                            className="text-gray-800 active:opacity-50 transition-opacity"
                            onClick={() => onNavigate('ChatInfo')}
                        />
                        {/* 气泡 Toast 落在汉堡菜单正下方 */}
                        {showToast && (
                            <div className="absolute top-8 right-0 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)] border border-gray-100 rounded-lg px-3 py-2 flex items-center gap-1.5 whitespace-nowrap animate-[fadeInOut_2s_ease-in-out_forwards] z-50">
                                <Sparkles size={14} className="text-purple-500" />
                                <span className="text-xs font-bold text-gray-800">存闪光成功</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* 聊天内容区 */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                <div className="text-center text-xs text-gray-400 my-2">昨天 14:20</div>

                {messageData.map((msg) => {
                    const isMe = msg.sender === 'me';
                    return (
                        <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-2`}>
                            {!isMe && (
                                <img src={msg.senderAvatar} alt="avatar" className="w-10 h-10 rounded-full mr-3 shrink-0" />
                            )}
                            <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[75%]`}>
                                {!isMe && <span className="text-xs text-gray-500 mb-1 ml-1">{msg.senderName}</span>}

                                {/* 消息气泡渲染 */}
                                <div
                                    onContextMenu={(e) => handleInteraction(e, msg.id, isMe)}
                                    onDoubleClick={(e) => handleInteraction(e, msg.id, isMe)}
                                    className={`relative rounded-2xl px-4 py-2.5 text-[15px] shadow-sm
                    ${isMe ? 'bg-[#0099ff] text-white rounded-tr-sm' : 'bg-white text-gray-900 border border-gray-100 rounded-tl-sm'}
                    ${(msg.type === 'file' || msg.type === 'link') ? 'cursor-pointer active:scale-[0.98] transition-transform' : ''}
                  `}
                                >
                                    {msg.type === 'text' && <span>{msg.content}</span>}

                                    {msg.type === 'notification' && (
                                        <div className="flex flex-col gap-1">
                                            <div className="font-semibold text-red-500 text-sm flex items-center gap-1">
                                                <span>[群公告]</span>
                                            </div>
                                            <span>{msg.content}</span>
                                        </div>
                                    )}

                                    {msg.type === 'file' && (
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                                                <span className="text-orange-500 font-bold text-xs">PDF</span>
                                            </div>
                                            <div className="flex flex-col min-w-0">
                                                <span className="font-medium truncate">{msg.fileName}</span>
                                                <span className="text-xs opacity-70">{msg.fileSize}</span>
                                            </div>
                                        </div>
                                    )}

                                    {msg.type === 'link' && (
                                        <div className="flex flex-col gap-2">
                                            <span>{msg.content}</span>
                                            <div className="bg-gray-50 border border-gray-100 p-2 rounded-lg flex items-center gap-2 mt-1">
                                                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center shrink-0">
                                                    <span className="text-blue-500 text-xs font-bold">🔗</span>
                                                </div>
                                                <span className="text-sm font-medium text-gray-700 truncate">{msg.linkTitle}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            {isMe && (
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=mine" alt="avatar" className="w-10 h-10 rounded-full ml-3 shrink-0" />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* 底部输入框 */}
            <div className="px-3 py-2.5 bg-gray-50 border-t border-gray-200 shrink-0 flex items-center gap-3">
                <div className="flex-1 bg-white border border-gray-300 rounded-full px-4 py-2 flex items-center">
                    <input
                        type="text"
                        placeholder="去交流..."
                        className="w-full text-[15px] outline-none bg-transparent"
                    />
                </div>
                <Smile size={26} className="text-gray-600 shrink-0" />
                <PlusCircle size={26} className="text-gray-600 shrink-0" />
            </div>

            {/* 条件渲染覆盖层 (利用 position: absolute/fixed 覆盖当前 ChatWindow) */}
            {currentView === 'ChatInfo' && <GroupSettings onNavigate={onNavigate} />}
            {currentView === 'AuraScanner' && (
                <>
                    <GroupSettings onNavigate={onNavigate} />
                    <AuraScannerModal onNavigate={onNavigate} />
                </>
            )}
            {currentView === 'AuraResult' && (
                <>
                    <GroupSettings onNavigate={onNavigate} />
                    <AuraResultModal onNavigate={onNavigate} />
                </>
            )}

            {/* 长按/双击菜单浮层 (全局) */}
            {contextMenu && (
                <div className="fixed inset-0 z-[100]">
                    <div className="absolute inset-0" onClick={() => setContextMenu(null)} onContextMenu={(e) => { e.preventDefault(); setContextMenu(null); }} />
                    <div
                        className="absolute flex flex-col gap-2 transition-all duration-200"
                        style={{
                            top: Math.max(contextMenu.y - 145, 60),
                            left: contextMenu.isMe ? Math.max(contextMenu.x - 270, 20) : Math.min(contextMenu.x, window.innerWidth - 290),
                            width: 270,
                            transform: `translateY(${contextMenu.y < 150 ? '190px' : '0'})` // 若太靠上则向下翻转
                        }}
                    >
                        {/* 快捷表态 */}
                        <div className="bg-[#2a2a2a] rounded-full px-4 py-2.5 flex justify-between items-center shadow-xl border border-gray-700/50 animate-[fadeIn_0.2s_ease-out]">
                            <span className="text-[24px] hover:scale-110 cursor-pointer transition-transform origin-bottom">👍</span>
                            <span className="text-[24px] hover:scale-110 cursor-pointer transition-transform origin-bottom">👌</span>
                            <span className="text-[24px] hover:scale-110 cursor-pointer transition-transform origin-bottom">❤️</span>
                            <span className="text-[24px] hover:scale-110 cursor-pointer transition-transform origin-bottom">🐶</span>
                            <span className="text-[24px] hover:scale-110 cursor-pointer transition-transform origin-bottom">😘</span>
                            <ChevronRight size={20} className="text-gray-400 ml-1" />
                        </div>

                        {/* 操作面板 */}
                        <div className="bg-[#2a2a2a] rounded-2xl p-4 shadow-xl border border-gray-700/50 text-white grid grid-cols-5 gap-y-4 gap-x-2 relative animate-[fadeIn_0.2s_ease-out_0.05s_both]">
                            {/* 朝下的提示小箭头（简化判断） */}
                            {contextMenu.y >= 150 && (
                                <div className={`absolute -bottom-2 w-4 h-4 bg-[#2a2a2a] border-b border-r border-gray-700/50 rotate-45 ${contextMenu.isMe ? 'right-6' : 'left-8'}`} />
                            )}
                            {contextMenu.y < 150 && (
                                <div className={`absolute -top-2 w-4 h-4 bg-[#2a2a2a] border-t border-l border-gray-700/50 rotate-45 ${contextMenu.isMe ? 'right-6' : 'left-8'}`} />
                            )}

                            {[
                                { icon: <Copy size={22} />, label: "复制" },
                                { icon: <Forward size={22} />, label: "转发" },
                                { icon: <Star size={22} />, label: "收藏" },
                                { icon: <Trash size={22} />, label: "删除" },
                                { icon: <CheckCircle size={22} />, label: "多选" },
                                { icon: <Quote size={22} />, label: "引用" },
                                { icon: <Languages size={22} />, label: "翻译" },
                                { icon: <Crop size={22} />, label: "截图" }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center justify-center gap-1.5 cursor-pointer active:opacity-50">
                                    <div className="text-gray-200">{item.icon}</div>
                                    <span className="text-[10px] text-gray-400">{item.label}</span>
                                </div>
                            ))}

                            {/* ====== 存闪光 专属提权入口 ====== */}
                            <div
                                className="flex flex-col items-center justify-center gap-1.5 cursor-pointer active:opacity-50"
                                onClick={(e) => {
                                    if (!menuRef.current) return;
                                    const sourceRect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                    const targetRect = menuRef.current.getBoundingClientRect();

                                    // 1. 关闭菜单
                                    setContextMenu(null);

                                    // 2. 动态生成一个用于飞行的临时星星节点
                                    const sparkNode = document.createElement('div');
                                    sparkNode.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>`;
                                    sparkNode.style.position = 'fixed';
                                    sparkNode.style.left = `${sourceRect.left + sourceRect.width / 2}px`;
                                    sparkNode.style.top = `${sourceRect.top + sourceRect.height / 2}px`;
                                    sparkNode.style.transform = 'translate(-50%, -50%)';
                                    sparkNode.style.color = '#a855f7'; // purple-500
                                    sparkNode.style.zIndex = '9999';
                                    sparkNode.style.pointerEvents = 'none';
                                    sparkNode.style.filter = 'drop-shadow(0 0 8px rgba(168,85,247,0.6))';
                                    document.body.appendChild(sparkNode);

                                    // 3. Web Animations API 抛物线驱动
                                    const tx = targetRect.left + targetRect.width / 2 - (sourceRect.left + sourceRect.width / 2);
                                    const ty = targetRect.top + targetRect.height / 2 - (sourceRect.top + sourceRect.height / 2);

                                    const animation = sparkNode.animate([
                                        { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
                                        { transform: `translate(calc(-50% + ${tx * 0.4}px), calc(-50% + ${ty * 0.8}px)) scale(1.5) rotate(90deg)`, opacity: 1 },
                                        { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0.2) rotate(180deg)`, opacity: 0 }
                                    ], {
                                        duration: 600,
                                        easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                                        fill: 'forwards'
                                    });

                                    // 4. 动画结束后清理 DOM 并弹出 Toast
                                    animation.onfinish = () => {
                                        sparkNode.remove();
                                        setShowToast(true);

                                        // 5. 抓取是否是目标大作业中期汇报公告
                                        const targetMsg = messageData.find(m => m.id === contextMenu.msgId);
                                        if (targetMsg && targetMsg.content.includes("明天下午3:00要进行一下大作业中期汇报")) {
                                            const tomorrow = new Date();
                                            tomorrow.setDate(tomorrow.getDate() + 1);
                                            tomorrow.setHours(15, 0, 0, 0);

                                            setGlobalWakeupData(prev => {
                                                if (prev.some(w => w.id === 'ddl-midterm')) return prev;
                                                return [
                                                    {
                                                        id: 'ddl-midterm',
                                                        type: 'ddl',
                                                        title: '大作业中期汇报',
                                                        keyword: '大作业中期',
                                                        dueDateStr: tomorrow.toISOString(),
                                                        docCount: 1
                                                    },
                                                    ...prev
                                                ];
                                            });
                                        }

                                        // Toast 展示 2 秒后消失
                                        setTimeout(() => setShowToast(false), 2000);
                                    };
                                }}
                            >
                                <div className="text-purple-400 relative">
                                    <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-md animate-pulse" />
                                    <Sparkles size={22} className="relative z-10 animate-pulse" />
                                </div>
                                <span className="text-[10px] text-purple-400 font-medium">存闪光</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 旧的 CSS 飞行动画遗留已清除 */}
            <style>{`
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translateY(-5px); }
                    15% { opacity: 1; transform: translateY(0); }
                    80% { opacity: 1; transform: translateY(0); }
                    100% { opacity: 0; transform: translateY(-5px); }
                }
            `}</style>
        </div>
    );
}
