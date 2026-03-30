import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FileText, Image as ImageIcon, Link2, Download } from 'lucide-react';
import { SmartBundleLevel1 } from '../mockData';

interface Props {
    bundle: SmartBundleLevel1;
    viewMode: 'gallery' | 'list';
    highlightKeyword?: string;
}

export default function KnowledgeCard({ bundle, viewMode, highlightKeyword }: Props) {
    // 展开状态控制
    const [isExpanded, setIsExpanded] = useState(false);
    const [expandedSubIds, setExpandedSubIds] = useState<string[]>([]);

    const toggleLevel1 = () => setIsExpanded(!isExpanded);

    const toggleLevel2 = (subId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setExpandedSubIds(prev =>
            prev.includes(subId) ? prev.filter(id => id !== subId) : [...prev, subId]
        );
    };

    // Feature 4: 联动展开
    React.useEffect(() => {
        if (highlightKeyword) {
            const shouldExpandCard = bundle.topic.includes(highlightKeyword) ||
                bundle.summary.includes(highlightKeyword) ||
                bundle.subBundles.some(sub => sub.title.includes(highlightKeyword) || sub.summary.includes(highlightKeyword) || sub.items.some(item => item.title.includes(highlightKeyword)));

            if (shouldExpandCard) {
                setIsExpanded(true);
                const matchingSubIds = bundle.subBundles.filter(sub =>
                    sub.title.includes(highlightKeyword) ||
                    sub.summary.includes(highlightKeyword) ||
                    sub.items.some(item => item.title.includes(highlightKeyword))
                ).map(sub => sub.id);

                if (matchingSubIds.length > 0) {
                    setExpandedSubIds(prev => Array.from(new Set([...prev, ...matchingSubIds])));
                }
            }
        }
    }, [highlightKeyword, bundle]);

    const getIconForType = (type: string) => {
        switch (type) {
            case 'pdf': return <FileText size={14} className="text-orange-500" />;
            case 'image': return <ImageIcon size={14} className="text-blue-500" />;
            case 'link': return <Link2 size={14} className="text-green-500" />;
            default: return <FileText size={14} className="text-gray-500" />;
        }
    };

    // --- 画廊视图渲染 ---
    if (viewMode === 'gallery') {
        return (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col shrink-0 gap-3 transition-all hover:shadow-md cursor-pointer" onClick={toggleLevel1}>
                <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                        <h3 className="font-bold text-[18px] text-gray-900">{bundle.topic}</h3>
                        <span className="text-[13px] text-gray-400 font-medium">{bundle.totalItems} 项资料聚类</span>
                    </div>
                    <div className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                        <ChevronDown size={20} className="text-gray-400" />
                    </div>
                </div>

                {bundle.coverImg && !isExpanded && (
                    <div className="w-full h-32 rounded-xl overflow-hidden mt-1">
                        <img src={bundle.coverImg} alt="cover" className="w-full h-full object-cover" />
                    </div>
                )}

                <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100/50 flex">
                    <p className="text-[13px] text-gray-700 leading-snug"><span className="font-bold text-[#0099ff] mr-1">AI 提炼:</span>{bundle.summary}</p>
                </div>

                {/* 展开的二级目录内容 (Gallery) */}
                {isExpanded && (
                    <div className="flex flex-col gap-3 mt-2 animate-[fadeIn_0.2s_ease-out]">
                        {bundle.subBundles.map(sub => (
                            <div key={sub.id} className="bg-gray-50 rounded-xl p-3 border border-gray-100/80">
                                <div className="flex items-center justify-between font-bold text-[15px] text-gray-800 mb-1" onClick={(e) => toggleLevel2(sub.id, e)}>
                                    <span>{sub.title} ({sub.items.length})</span>
                                    <ChevronRight size={18} className={`text-gray-400 transition-transform ${expandedSubIds.includes(sub.id) ? 'rotate-90' : ''}`} />
                                </div>
                                <p className="text-[12px] text-gray-500 mb-3">{sub.summary}</p>

                                {/* 第三级文件展示横向滚动或者瀑布 */}
                                {expandedSubIds.includes(sub.id) && (
                                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide pt-1">
                                        {sub.items.map(item => {
                                            const isHighlighted = highlightKeyword && item.title.includes(highlightKeyword);
                                            return (
                                                <div key={item.id} id={`item-hlt-${item.id}`} className={`w-32 rounded-lg p-2 border shrink-0 flex flex-col justify-between transition-colors duration-500 ${isHighlighted ? 'bg-blue-50 border-blue-200 shadow-md' : 'bg-white border-gray-200 shadow-sm'}`} onClick={e => e.stopPropagation()}>
                                                    {item.thumbnailUrl ? (
                                                        <div className="w-full h-20 rounded bg-gray-100 mb-2 overflow-hidden shadow-inner">
                                                            <img src={item.thumbnailUrl} alt="thumb" className="w-full h-full object-cover" />
                                                        </div>
                                                    ) : (
                                                        <div className="w-full h-16 rounded bg-gray-50 mb-2 flex items-center justify-center border border-gray-100/50">
                                                            {getIconForType(item.type)}
                                                        </div>
                                                    )}
                                                    <div className="font-medium text-[12px] text-gray-800 truncate mb-0.5">{item.title}</div>
                                                    <div className="flex justify-between items-center text-[10px] text-gray-400">
                                                        <span>{item.size || '链接'}</span>
                                                        <Download size={12} className="text-gray-300" />
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    // --- 大纲列表视图渲染 (紧凑) ---
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col shrink-0 transition-all">
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50/50 border-b border-gray-100 cursor-pointer active:bg-gray-100" onClick={toggleLevel1}>
                <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0099ff]" />
                    <h3 className="font-bold text-[16px] text-gray-900">{bundle.topic}</h3>
                    <span className="text-[12px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">合集</span>
                </div>
                <ChevronRight size={20} className={`text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
            </div>

            {isExpanded && (
                <div className="flex flex-col bg-white animate-[fadeIn_0.2s_ease-out]">
                    <div className="px-4 py-2 bg-blue-50/30 text-[12px] text-gray-600 border-b border-gray-50 flex gap-2">
                        <SparkleIcon />
                        <span className="truncate">{bundle.summary}</span>
                    </div>

                    {bundle.subBundles.map(sub => (
                        <div key={sub.id} className="border-b border-gray-50 last:border-0 relative">
                            <div
                                className="pl-8 pr-4 py-3 flex justify-between items-center cursor-pointer hover:bg-gray-50 text-[14px] font-medium text-gray-800"
                                onClick={(e) => toggleLevel2(sub.id, e)}
                            >
                                <span>{sub.title}</span>
                                <div className="flex items-center gap-2">
                                    <span className="text-[12px] text-gray-400">{sub.items.length} 篇</span>
                                    <ChevronRight size={16} className={`text-gray-400 transition-transform ${expandedSubIds.includes(sub.id) ? 'rotate-90' : ''}`} />
                                </div>
                            </div>

                            {expandedSubIds.includes(sub.id) && (
                                <div className="pl-12 pr-4 pb-3 flex flex-col gap-2 relative">
                                    <div className="absolute left-9 top-0 bottom-3 w-px bg-gray-200" /> {/* 层级指示线 */}
                                    {sub.items.map(item => {
                                        const isHighlighted = highlightKeyword && item.title.includes(highlightKeyword);
                                        return (
                                            <div key={item.id} id={`item-hlt-${item.id}`} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer border transition-colors duration-500 ${isHighlighted ? 'bg-blue-50 border-blue-200' : 'border-transparent hover:border-gray-100 hover:bg-gray-50'}`}>
                                                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                                                    {getIconForType(item.type)}
                                                </div>
                                                <div className="flex flex-col min-w-0 flex-1">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <span className="font-medium text-[13px] text-gray-900 truncate">{item.title}</span>
                                                        <span className="text-[11px] text-gray-400 shrink-0">{item.dateStr}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        <span className="text-[11px] text-gray-500 truncate">{item.summary}</span>
                                                        <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded shrink-0">{item.sourceGroup}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

const SparkleIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#0099ff] shrink-0 mt-0.5">
        <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
)
