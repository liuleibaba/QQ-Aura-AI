import { useState, useEffect } from 'react';
import { ViewState } from '../App';
import { ChevronRight, BellRing, Lightbulb, Flame, Sparkles } from 'lucide-react';
import { WakeupItem } from '../mockData';

interface Props {
    onNavigate: (view: ViewState, params?: any) => void;
    globalWakeupData: WakeupItem[];
}

export default function AuraCapsule({ onNavigate, globalWakeupData }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Feature 6: 2.5 秒定时心跳控制器，驱动列表轮替流转
    useEffect(() => {
        if (!globalWakeupData || globalWakeupData.length <= 1) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % globalWakeupData.length);
        }, 2500);
        return () => clearInterval(timer);
    }, [globalWakeupData]);

    // 安全底座：确保外部数据移除时缩小边界不越界报修
    useEffect(() => {
        if (globalWakeupData && currentIndex >= globalWakeupData.length) {
            setCurrentIndex(Math.max(0, globalWakeupData.length - 1));
        }
    }, [globalWakeupData, currentIndex]);

    const handleCardClick = (item: WakeupItem) => {
        onNavigate('SpaceHome', { ...item });
    };

    interface ProcessedWakeupItem extends WakeupItem {
        isUrgent?: boolean;
        urgencyText?: string;
        dateTimeStr?: string;
    }

    const now = Date.now();
    let processedWakeupData: ProcessedWakeupItem[] = (globalWakeupData || []).map(item => {
        const enrichedItem: ProcessedWakeupItem = { ...item };
        if (item.type === 'ddl' && item.dueDateStr) {
            const dueTime = new Date(item.dueDateStr).getTime();
            const diffMs = dueTime - now;
            const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));
            const isUrgent = diffHours <= 24 && diffHours > 0;

            const dateObj = new Date(dueTime);
            const isTomorrow = new Date(now + 86400000).getDate() === dateObj.getDate();
            const dayStr = isTomorrow ? '明天' : `${dateObj.getMonth() + 1}月${dateObj.getDate()}日`;
            const timeStr = `${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`;

            enrichedItem.subtitle = `${dayStr} ${timeStr} 截止 · 关联 ${item.docCount || 0} 份文献`;
            enrichedItem.dateTimeStr = `${dayStr} ${timeStr}`;
            enrichedItem.isUrgent = isUrgent;

            if (diffMs > 0) {
                const diffDays = Math.floor(diffHours / 24);
                enrichedItem.urgencyText = isUrgent ? `剩余${diffHours}小时` : `${diffDays}天后`;
            } else {
                enrichedItem.urgencyText = '已逾期';
                enrichedItem.isUrgent = true;
            }
        }
        return enrichedItem;
    });

    // 重新排序：紧急DDL优先(1) > 本周闪光点(2) > 常看推荐(3) > 普通DDL(4) > 猜你需要(5)
    processedWakeupData.sort((a, b) => {
        const getPriority = (item: ProcessedWakeupItem) => {
            if (item.type === 'ddl' && item.isUrgent) return 1;
            if (item.type === 'highlight') return 2;
            if (item.type === 'frequent') return 3;
            if (item.type === 'ddl' && !item.isUrgent) return 4;
            if (item.type === 'intent') return 5;
            return 6;
        };
        return getPriority(a) - getPriority(b);
    });

    const getIconForType = (type: string) => {
        switch (type) {
            case 'ddl':
                return <BellRing size={15} className="text-orange-500 animate-[wiggle_1s_ease-in-out_infinite]" />;
            case 'intent':
                return <Lightbulb size={15} className="text-blue-500" />;
            case 'frequent':
                return <Flame size={15} className="text-red-500" />;
            case 'highlight':
                return <Sparkles size={15} className="text-purple-500 animate-[twinkle_1.6s_ease-in-out_infinite]" />;
            default:
                return null;
        }
    };

    const getTypeTitle = (item: ProcessedWakeupItem) => {
        if (item.type === 'frequent') return '最近常看';
        if (item.type === 'intent') return '猜你需要';
        if (item.type === 'highlight') return '本周闪光点';
        return item.isUrgent ? '紧急待办' : '待办事项';
    };

    const getCleanTitle = (item: ProcessedWakeupItem) => {
        if (item.type === 'highlight' && item.highlightTopic) {
            return `🌟 ${item.highlightTopic}`;
        }
        if (item.title.includes('：')) {
            return item.title.split('：')[1].trim();
        }
        return item.title;
    };

    if (processedWakeupData.length === 0) return null;

    return (
        <div className="mx-3 mt-2 mb-1 bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-blue-50/50 overflow-hidden relative backdrop-blur z-20 h-[56px]">
            <style>{`
                @keyframes wiggle {
                    0%, 100% { transform: rotate(-10deg); }
                    50% { transform: rotate(10deg); }
                }
                @keyframes twinkle {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.15); opacity: 0.85; }
                }
            `}</style>

            {/* 轮播视界区域 */}
            <div className="relative w-full h-full">
                {processedWakeupData.map((item, index) => {
                    // Feature 6 动向判定：当前提示从向下消失，下一条提示从上方出现
                    let stateClass = '-translate-y-[100%] opacity-0 z-0'; // 等待从上方入场
                    if (index === currentIndex) {
                        stateClass = 'translate-y-0 opacity-100 z-10'; // 聚光灯中央
                    } else if (index === (currentIndex - 1 + processedWakeupData.length) % processedWakeupData.length && processedWakeupData.length > 1) {
                        stateClass = 'translate-y-[100%] opacity-0 z-0'; // 往下退场
                    }

                    return (
                        <div
                            key={item.id}
                            className={`absolute inset-0 flex items-center justify-between px-3 py-2.5 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer active:opacity-70 ${stateClass}`}
                            onClick={() => handleCardClick(item)}
                        >
                            {/* 左侧：UI和标题 */}
                            <div className="flex items-center gap-1.5 shrink-0">
                                <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${item.type === 'intent' ? 'bg-blue-50' : item.type === 'frequent' ? 'bg-red-50' : item.type === 'highlight' ? 'bg-gradient-to-br from-purple-50 to-indigo-50' : 'bg-orange-50'}`}>
                                    {getIconForType(item.type)}
                                </div>
                                <span className={`text-[13px] font-bold tracking-tight ${item.type === 'intent' ? 'text-blue-600' : item.type === 'frequent' ? 'text-red-500' : item.type === 'highlight' ? 'text-purple-600' : 'text-orange-600'}`}>
                                    {getTypeTitle(item)}
                                </span>
                            </div>

                            {/* 中间：胶囊内容 */}
                            <div className="flex-1 min-w-0 mx-2 flex items-center">
                                <div className="bg-gray-50/80 px-2.5 py-1.5 rounded-full flex items-center gap-1.5 w-full">
                                    <span className="text-[12px] text-gray-700 truncate flex-1 font-medium">
                                        {getCleanTitle(item)}
                                    </span>
                                    {item.type === 'highlight' && item.highlightPercent != null && (
                                        <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-semibold border bg-purple-50 text-purple-600 border-purple-200">
                                            {item.highlightPercent}%
                                        </span>
                                    )}
                                    {item.urgencyText && (
                                        <span className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-semibold border ${(item as any).isUrgent ? 'animate-[pulse_2s_ease-in-out_infinite] bg-red-100/80 text-red-600 border-red-200' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
                                            {item.urgencyText}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* 右侧：右箭头 */}
                            <div className="shrink-0 flex items-center gap-0.5">
                                {item.dateTimeStr && (
                                    <span className="text-[11px] text-gray-400 font-medium mr-1">{item.dateTimeStr}</span>
                                )}
                                <ChevronRight size={18} className="text-gray-300" />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
