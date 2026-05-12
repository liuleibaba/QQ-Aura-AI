import { useState, useMemo, useEffect } from 'react';
import { ViewState } from '../App';
import { Search, FolderKanban, Users, Clock, LayoutGrid, List, Sparkles, FileText, Image as ImageIcon, Link2, Download, ChevronDown, TrendingUp, X } from 'lucide-react';
import KnowledgeCard from './KnowledgeCard';
import AuraAssistantModal from './AuraAssistantModal';
import { knowledgeData, SmartBundleLevel1, KnowledgeItem, WakeupItem, weeklyHighlightSources } from '../mockData';

interface Props {
    onNavigate: (view: ViewState, params?: any) => void;
    initialParams?: any;
    globalWakeupData: WakeupItem[];
    setGlobalWakeupData: React.Dispatch<React.SetStateAction<WakeupItem[]>>;
}

export default function SpaceHome({ onNavigate, initialParams, globalWakeupData, setGlobalWakeupData }: Props) {
    const [activeTab, setActiveTab] = useState<'topic' | 'group' | 'timeline'>('topic');
    const [viewMode, setViewMode] = useState<'gallery' | 'list'>('gallery');
    const [showAuraModal, setShowAuraModal] = useState(false);
    const [searchFilter, setSearchFilter] = useState('');

    // Feature 5 改良: 导入成功弹窗
    const [showImportSuccess, setShowImportSuccess] = useState(false);
    const [importCount, setImportCount] = useState(0);

    const [isDdlExpanded, setIsDdlExpanded] = useState(false);

    // Feature 4: Active Wakeup States
    const [highlightKeyword, setHighlightKeyword] = useState<string>('');
    const [ddlQueue, setDdlQueue] = useState<any[]>([]);
    const [isDdlDone, setIsDdlDone] = useState(false);

    // 本周闪光点置顶卡片
    const [highlightCard, setHighlightCard] = useState<WakeupItem | null>(null);
    const [isHighlightExpanded, setIsHighlightExpanded] = useState(false);

    useEffect(() => {
        // 无条件从全局同步最新的 DDL 列表
        const allDdls = globalWakeupData.filter(item => item.type === 'ddl');
        setDdlQueue(allDdls);

        if (initialParams) {
            if (initialParams.type === 'highlight') {
                // 命中本周闪光点入口，置顶展示统计卡片
                setHighlightCard(initialParams as WakeupItem);
                setIsHighlightExpanded(true);
                if (initialParams.keyword) {
                    setHighlightKeyword(initialParams.keyword);
                    setTimeout(() => setHighlightKeyword(''), 1500);
                }
            } else if (initialParams.type === 'intent' || initialParams.type === 'frequent') {
                if (initialParams.keyword) {
                    setSearchFilter(initialParams.keyword);
                    setHighlightKeyword(initialParams.keyword);
                    // 1.5 秒后清除高亮效果
                    setTimeout(() => {
                        setHighlightKeyword('');
                    }, 1500);
                }
            } else if (initialParams.action === 'import_success') {
                // 从扫描结果页带参跳转而来，唤起全屏半透明拦截的成功提示框
                setImportCount(initialParams.count || 0);
                setShowImportSuccess(true);
            }
        }
    }, [initialParams, globalWakeupData]);

    // 模拟搜索过滤：针对一级大类和其下属项进行关键词检查
    const displayData = useMemo(() => {
        if (!searchFilter.trim()) return knowledgeData;

        return knowledgeData.map(bundle => {
            const matchBundleLevel = bundle.topic.includes(searchFilter) || bundle.summary.includes(searchFilter);
            if (matchBundleLevel) return bundle;

            const filteredSubs = bundle.subBundles.map(sub => {
                const matchSubLevel = sub.title.includes(searchFilter) || sub.summary.includes(searchFilter);
                if (matchSubLevel) return sub;

                const filteredItems = sub.items.filter(item =>
                    item.title.includes(searchFilter) || item.summary.includes(searchFilter) || item.sourceGroup.includes(searchFilter)
                );
                return { ...sub, items: filteredItems };
            }).filter(sub => sub.items.length > 0);

            if (filteredSubs.length > 0) {
                return { ...bundle, subBundles: filteredSubs };
            }
            return null;
        }).filter(Boolean) as SmartBundleLevel1[];
    }, [searchFilter]);

    // Feature 5: 提取并全局过滤更底层的扁平资源列表 (用于 Group 和 Timeline 分类)
    const filteredItems = useMemo(() => {
        const all: KnowledgeItem[] = [];
        knowledgeData.forEach(b => {
            b.subBundles.forEach(sub => {
                sub.items.forEach(item => {
                    all.push(item);
                });
            });
        });

        if (!searchFilter.trim()) return all;
        const lowerFilter = searchFilter.toLowerCase();
        return all.filter(item =>
            item.title.toLowerCase().includes(lowerFilter) ||
            item.summary.toLowerCase().includes(lowerFilter) ||
            item.sourceGroup.toLowerCase().includes(lowerFilter)
        );
    }, [searchFilter]);

    // 按来源群聊聚类
    const groupData = useMemo(() => {
        const map = new Map<string, KnowledgeItem[]>();
        filteredItems.forEach(item => {
            if (!map.has(item.sourceGroup)) map.set(item.sourceGroup, []);
            map.get(item.sourceGroup)!.push(item);
        });
        // 根据群内项目数量降序排列
        return Array.from(map.entries()).sort((a, b) => b[1].length - a[1].length);
    }, [filteredItems]);

    // 按时间线聚类与日历数据
    const timelineData = useMemo(() => {
        const map = new Map<string, KnowledgeItem[]>();
        filteredItems.forEach(item => {
            if (!map.has(item.dateStr)) map.set(item.dateStr, []);
            map.get(item.dateStr)!.push(item);
        });
        // 按时间倒序
        return Array.from(map.entries()).sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime());
    }, [filteredItems]);

    const calendarDates = useMemo(() => {
        return Array.from(new Set(filteredItems.map(i => i.dateStr)))
            .sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    }, [filteredItems]);

    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const handleDateClick = (date: string) => {
        setSelectedDate(date);
        const el = document.getElementById(`timeline-${date}`);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#f8f9fa] relative z-20 animate-[slideInRight_0.25s_ease-out]">
            {/* 顶部导航区 */}
            <div className="bg-white px-4 py-3 shrink-0 shadow-sm z-20 relative">
                <div className="flex items-center justify-between mb-3 relative">
                    {/* 左侧返回 */}
                    <div
                        className="w-8 h-8 flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-transform text-gray-600 hover:text-gray-900 absolute left-0"
                        onClick={() => onNavigate('MessageList')}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </div>

                    {/* 居中标题与图标 */}
                    <div className="flex items-center gap-2 justify-center w-full">
                        <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-md shadow-purple-500/20">
                            <Sparkles size={14} className="text-white" />
                        </div>
                        <span className="font-bold text-[18px] text-gray-900 tracking-tight">闪光空间</span>
                    </div>

                    {/* 右侧占位保持对称居中 */}
                    <div className="w-8 h-8 absolute right-0" />
                </div>

                {/* 全局搜索框 */}
                <div className="flex items-center bg-gray-100/80 rounded-xl px-3 py-2.5 border border-transparent focus-within:border-purple-300 focus-within:bg-white transition-all">
                    <Search size={18} className="text-gray-400 mr-2 shrink-0" />
                    <input
                        type="text"
                        placeholder="搜索资料、主题或群聊..."
                        value={searchFilter}
                        onChange={(e) => setSearchFilter(e.target.value)}
                        className="w-full text-[15px] outline-none bg-transparent placeholder-gray-400"
                    />
                </div>
            </div>

            {/* 维度分类 & 视图控制条 */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#f8f9fa] shrink-0 sticky top-0 z-10 border-b border-gray-100">
                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveTab('topic')}
                        className={`flex items-center gap-1.5 pb-1 border-b-2 transition-all ${activeTab === 'topic' ? 'border-[#0099ff] text-[#0099ff] font-bold' : 'border-transparent text-gray-500 font-medium'}`}
                    >
                        <FolderKanban size={16} />
                        <span className="text-[14px]">主题</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('group')}
                        className={`flex items-center gap-1.5 pb-1 border-b-2 transition-all ${activeTab === 'group' ? 'border-[#0099ff] text-[#0099ff] font-bold' : 'border-transparent text-gray-500 font-medium'}`}
                    >
                        <Users size={16} />
                        <span className="text-[14px]">群聊</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('timeline')}
                        className={`flex items-center gap-1.5 pb-1 border-b-2 transition-all ${activeTab === 'timeline' ? 'border-[#0099ff] text-[#0099ff] font-bold' : 'border-transparent text-gray-500 font-medium'}`}
                    >
                        <Clock size={16} />
                        <span className="text-[14px]">时间</span>
                    </button>
                </div>

                <div className="flex bg-white rounded-lg p-0.5 shadow-sm border border-gray-100">
                    <button
                        onClick={() => setViewMode('gallery')}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'gallery' ? 'bg-[#0099ff]/10 text-[#0099ff]' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <LayoutGrid size={16} />
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-[#0099ff]/10 text-[#0099ff]' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <List size={16} />
                    </button>
                </div>
            </div>

            {/* DDL 专属待办面板 (Feature 4) - 队列消耗机制 (仅群主题 Tab 显示) */}
            {activeTab === 'topic' && ddlQueue.length > 0 && (
                <div key={ddlQueue[0].id} className="mx-4 mt-4 bg-white rounded-xl p-4 shadow-sm border border-orange-100 relative overflow-hidden shrink-0 animate-[fadeIn_0.3s_ease-out]">
                    <div className="absolute top-0 left-0 w-1 h-full bg-orange-500 rounded-l-xl" />
                    <div className="flex items-start gap-3 w-full cursor-pointer group" onClick={() => setIsDdlExpanded(!isDdlExpanded)}>
                        <div
                            className={`w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5 cursor-pointer transition-colors border ${isDdlDone ? 'bg-orange-500 border-orange-500' : 'bg-white border-gray-300'}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                if (isDdlDone) return;
                                setIsDdlDone(true);
                                setTimeout(() => {
                                    // Feature 6: 这里不仅要移出本地队列，还要全局销毁这笔 DDL，实现打通
                                    const completedId = ddlQueue[0].id;
                                    setGlobalWakeupData(prev => prev.filter(w => w.id !== completedId));
                                    setDdlQueue(prev => prev.slice(1));
                                    setIsDdlDone(false);
                                    setIsDdlExpanded(false);
                                }, 1000);
                            }}
                        >
                            {isDdlDone && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                        </div>
                        <div className="flex flex-col flex-1">
                            <h4 className={`font-bold text-[15px] transition-all ${isDdlDone ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                {ddlQueue[0].title}
                            </h4>
                            <p className="text-[13px] text-gray-500 mt-1">
                                {(() => {
                                    const dateObj = new Date(ddlQueue[0].dueDateStr);
                                    const isTomorrow = new Date(Date.now() + 86400000).getDate() === dateObj.getDate();
                                    const dayStr = isTomorrow ? '明天' : `${dateObj.getMonth() + 1}月${dateObj.getDate()}日`;
                                    const timeStr = `${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`;
                                    return `${dayStr} ${timeStr} 截止 · 关联 ${ddlQueue[0].docCount} 份文献`;
                                })()}
                            </p>
                        </div>
                        <div className={`flex items-center justify-center pt-1 text-gray-400 group-hover:text-gray-600 transition-all duration-300 ${isDdlExpanded ? 'rotate-180' : ''}`}>
                            <ChevronDown size={18} />
                        </div>
                    </div>

                    {/* DDL 展开后的关联文献列表 */}
                    {isDdlExpanded && (
                        <div className="mt-3 pl-9 border-t border-orange-50 pt-3 flex flex-col gap-2 relative z-10 animate-[fadeIn_0.2s_ease-out]">
                            {filteredItems.slice(0, ddlQueue[0].docCount || 2).map(item => (
                                <ItemCard key={`ddl-item-${item.id}`} item={item} viewMode="list" highlightKeyword="" />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* 主体卡片区 */}
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4 relative">

            {/* 本周闪光点卡片（点击首页"本周闪光点"胶囊跳转后在顶部展示；随主体内容一同滚动） */}
            {activeTab === 'topic' && highlightCard && (
                <div className="bg-white rounded-xl p-4 shadow-sm border border-purple-100 relative overflow-hidden shrink-0 animate-[fadeIn_0.3s_ease-out]">
                    {/* 左侧紫色色条，与 DDL 橙色色条样式呼应 */}
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-400 to-indigo-400 rounded-l-xl" />

                    {/* 关闭按钮 */}
                    <button
                        onClick={() => setHighlightCard(null)}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors z-10"
                    >
                        <X size={14} />
                    </button>

                    {/* 头部：标题 */}
                    <div
                        className="flex items-start gap-3 cursor-pointer pr-6"
                        onClick={() => setIsHighlightExpanded(!isHighlightExpanded)}
                    >
                        <div className="shrink-0 w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center">
                            <span className="text-[18px]">🌟</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                                <span className="text-[12px] text-purple-600 font-bold tracking-wide">本周闪光点</span>
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-purple-50 text-purple-500 border border-purple-100">本周</span>
                            </div>
                            <h3 className="font-bold text-[16px] text-gray-900 mt-0.5 tracking-tight">
                                {highlightCard.highlightTopic}
                            </h3>
                        </div>
                        <ChevronDown
                            size={18}
                            className={`text-gray-400 transition-transform mt-1 ${isHighlightExpanded ? 'rotate-180' : ''}`}
                        />
                    </div>

                    {/* 数据条 */}
                    <div className="mt-3 flex items-center gap-2">
                        <TrendingUp size={13} className="text-purple-500 shrink-0" />
                        <div className="text-[12.5px] text-gray-600">
                            <span className="font-bold text-purple-600">占本周存入内容 {highlightCard.highlightPercent}%</span>
                            <span className="text-gray-300 mx-1.5">·</span>
                            <span className="text-gray-700">共 {highlightCard.highlightCount} 条</span>
                        </div>
                    </div>

                    {/* 进度条 */}
                    <div className="mt-2 h-1 w-full rounded-full bg-gray-100 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 transition-all duration-700"
                            style={{ width: `${highlightCard.highlightPercent}%` }}
                        />
                    </div>

                    <p className="mt-2.5 text-[12px] text-gray-500 leading-relaxed">
                        这是你本周投入最多的方向，继续深耕，闪光点会越来越亮 ✨
                    </p>

                    {/* 来源列表 */}
                    {isHighlightExpanded && (
                        <div className="mt-3 pt-3 border-t border-gray-100 animate-[fadeIn_0.25s_ease-out]">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[12px] text-gray-700 font-bold">附来源列表</span>
                                <span className="text-[11px] text-gray-400">{weeklyHighlightSources.length} 条记录</span>
                            </div>
                            <div className="flex flex-col gap-1">
                                {weeklyHighlightSources.map(src => (
                                    <div
                                        key={src.id}
                                        className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-purple-50/60 transition-colors cursor-pointer"
                                    >
                                        <div className="w-7 h-7 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                                            {getIconForType(src.type)}
                                        </div>
                                        <div className="flex flex-col flex-1 min-w-0">
                                            <span className="text-[12.5px] font-semibold text-gray-800 truncate">{src.title}</span>
                                            <span className="text-[10.5px] text-gray-400 truncate mt-0.5">
                                                {src.sourceGroup} · {src.dateStr}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ------ [按主题 Theme 渲染流] ------ */}
                {activeTab === 'topic' && (
                    displayData.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 opacity-50">
                            <Search size={48} className="text-gray-300 mb-4" />
                            <p className="text-gray-500">未找到相关资源</p>
                        </div>
                    ) : (
                        displayData.map(bundle => (
                            <KnowledgeCard
                                key={bundle.id}
                                bundle={bundle}
                                viewMode={viewMode}
                                highlightKeyword={highlightKeyword}
                            />
                        ))
                    )
                )}

                {/* ------ [按群聊 Group 渲染流] ------ */}
                {activeTab === 'group' && (
                    <div className="flex flex-col gap-6">
                        {groupData.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 opacity-50">
                                <Search size={48} className="text-gray-300 mb-4" />
                                <p className="text-gray-500">未找到相关资源</p>
                            </div>
                        ) : groupData.map(([groupName, items]) => (
                            <div key={groupName} className="flex flex-col gap-3">
                                <div className="sticky -top-4 bg-[#f8f9fa]/90 backdrop-blur-md z-10 py-2 px-4 -mx-4 border-b border-gray-200">
                                    <h3 className="font-bold text-[16px] text-gray-900 flex items-center gap-2">
                                        <Users size={16} className="text-[#0099ff]" />
                                        {groupName}
                                        <span className="text-[13px] text-gray-400 font-normal ml-auto">{items.length} 个记忆</span>
                                    </h3>
                                </div>
                                <div className={viewMode === 'gallery' ? "grid grid-cols-2 gap-3 pb-2" : "flex flex-col gap-3 pb-2"}>
                                    {items.map(item => <ItemCard key={item.id} item={item} viewMode={viewMode} highlightKeyword={highlightKeyword} />)}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* ------ [按时间线 Timeline 渲染流] ------ */}
                {activeTab === 'timeline' && (
                    <div className="flex flex-col h-full relative">
                        {/* 上半区：迷你横向滚动日历 */}
                        <div className="sticky -top-4 z-20 bg-[#f8f9fa] shadow-sm shadow-[#f8f9fa]/80 border-b border-gray-100 px-4 py-3 -mx-4 mb-4">
                            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
                                {calendarDates.map(ds => {
                                    const d = new Date(ds);
                                    const isSelected = selectedDate === ds;
                                    return (
                                        <div
                                            key={ds}
                                            onClick={() => handleDateClick(ds)}
                                            className={`flex flex-col items-center justify-center shrink-0 w-12 h-14 rounded-xl cursor-pointer transition-colors ${isSelected ? 'bg-[#0099ff] text-white shadow-md shadow-blue-500/20' : 'bg-white border border-gray-100 text-gray-600 hover:bg-gray-50'}`}
                                        >
                                            <span className="text-[10px] uppercase font-bold opacity-80">{['日', '一', '二', '三', '四', '五', '六'][d.getDay()]}</span>
                                            <span className="text-[16px] font-bold mt-0.5">{d.getDate()}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* 下半区：时光轴聚合列表 */}
                        <div className="flex flex-col relative pl-6 pb-12">
                            <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-gray-200 via-gray-200 to-transparent z-0" />

                            {timelineData.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-20 opacity-50 relative z-10">
                                    <Search size={48} className="text-gray-300 mb-4" />
                                    <p className="text-gray-500">无匹配时间节点</p>
                                </div>
                            ) : timelineData.map(([dateStr, items]) => (
                                <div key={dateStr} id={`timeline-${dateStr}`} className="mb-8 relative z-10 scroll-mt-24">
                                    <div className="absolute -left-[28px] top-1.5 w-4 h-4 rounded-full bg-white border-[3px] border-[#0099ff] shadow-sm z-10" />
                                    <h3 className="font-bold text-[15px] text-gray-900 mb-3 ml-2">{dateStr} <span className="text-gray-400 font-normal text-[12px] ml-2">存入 {items.length} 份记录</span></h3>

                                    <div className={viewMode === 'gallery' ? "grid grid-cols-2 gap-3 ml-2" : "flex flex-col gap-3 ml-2"}>
                                        {items.map(item => <ItemCard key={item.id} item={item} viewMode={viewMode} highlightKeyword={highlightKeyword} />)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* 底部拉伸空间以防被下方的 Tab/Fab 遮挡，对于长列表预留足够的 Overscroll 空间 */}
                <div className="h-32 shrink-0 w-full" />
            </div>

            {/* Aura AI 唤起悬浮面板与 Modal */}
            {!showAuraModal && (
                <div
                    onClick={() => setShowAuraModal(true)}
                    className="absolute bottom-6 right-6 w-14 h-14 bg-white/90 backdrop-blur border border-purple-100 shadow-[0_4px_20px_rgba(168,85,247,0.4)] rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform z-30 overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 animate-pulse" />
                    <Sparkles className="text-purple-600 relative z-10 w-6 h-6" />
                </div>
            )}

            {showAuraModal && (
                <>
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity animate-[fadeIn_0.3s_ease-out]" onClick={() => setShowAuraModal(false)} />
                    <AuraAssistantModal
                        onClose={() => setShowAuraModal(false)}
                        onSearchComplete={(keyword: string) => {
                            setSearchFilter(keyword);
                        }}
                    />
                </>
            )}

            {/* 一键导入成功拦截弹窗 */}
            {showImportSuccess && (
                <div className="absolute inset-0 z-50 flex items-center justify-center animate-[fadeIn_0.3s_ease-out]">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                    <div className="bg-white rounded-[24px] w-[80%] max-w-[320px] p-6 flex flex-col items-center justify-center relative z-10 shadow-2xl animate-[slideUp_0.4s_cubic-bezier(0.16,1,0.3,1)]">
                        <div className="w-16 h-16 rounded-full bg-[#0099ff]/10 flex items-center justify-center mb-4 inner-shadow-[0_0_15px_rgba(0,153,255,0.3)]">
                            <Sparkles size={32} className="text-[#0099ff]" />
                        </div>
                        <h3 className="font-bold text-[18px] text-gray-900 mb-2">已成功提取并导入</h3>
                        <p className="text-[14px] text-gray-500 text-center mb-6 leading-relaxed">
                            已为您沉淀 <span className="font-bold text-[#0099ff]">{importCount}</span> 份闪光资产，可直接在上方不同维度分类下翻阅查看。
                        </p>
                        <button
                            onClick={() => setShowImportSuccess(false)}
                            className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-bold text-[15px] active:scale-95 transition-transform"
                        >
                            好的，去看看
                        </button>
                    </div>
                </div>
            )}

            <style>{`
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(50%); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
      `}</style>
        </div>
    );
}

// 供新分类直接消费的单条资料内部渲染卡片
const getIconForType = (type: string) => {
    switch (type) {
        case 'pdf': return <FileText size={14} className="text-orange-500" />;
        case 'image': return <ImageIcon size={14} className="text-blue-500" />;
        case 'link': return <Link2 size={14} className="text-green-500" />;
        default: return <FileText size={14} className="text-gray-500" />;
    }
};

const ItemCard = ({ item, viewMode, highlightKeyword }: { item: KnowledgeItem, viewMode: 'gallery' | 'list', highlightKeyword: string }) => {
    const isHighlighted = highlightKeyword && (item.title.includes(highlightKeyword) || item.summary.includes(highlightKeyword));

    if (viewMode === 'list') {
        return (
            <div id={`item-hlt-${item.id}`} className={`flex items-center gap-3 w-full p-3 rounded-xl border transition-colors duration-500 cursor-pointer hover:bg-gray-50 ${isHighlighted ? 'bg-blue-50 border-blue-200 shadow-md' : 'bg-white border-gray-100 shadow-sm'}`}>
                {item.thumbnailUrl ? (
                    <img src={item.thumbnailUrl} alt="thumb" className="w-10 h-10 rounded shrink-0 object-cover" />
                ) : (
                    <div className="w-10 h-10 rounded bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                        {getIconForType(item.type)}
                    </div>
                )}
                <div className="flex flex-col flex-1 min-w-0">
                    <span className="font-bold text-[14px] text-gray-900 truncate w-full">{item.title}</span>
                    <span className="text-[12px] text-gray-500 truncate w-full mt-0.5">{item.summary}</span>
                </div>
                {item.size && <span className="text-[11px] text-gray-400 shrink-0 whitespace-nowrap">{item.size}</span>}
            </div>
        );
    }

    return (
        <div id={`item-hlt-${item.id}`} className={`flex flex-col p-2.5 rounded-xl border transition-colors duration-500 cursor-pointer hover:shadow-md ${isHighlighted ? 'bg-blue-50 border-blue-200 shadow-md' : 'bg-white border-gray-100 shadow-sm'}`}>
            {item.thumbnailUrl ? (
                <div className="w-full h-24 rounded-lg bg-gray-100 mb-2 overflow-hidden shadow-inner">
                    <img src={item.thumbnailUrl} alt="thumb" className="w-full h-full object-cover" />
                </div>
            ) : (
                <div className="w-full h-20 rounded-lg bg-gray-50 mb-2 flex items-center justify-center border border-gray-100/50">
                    {getIconForType(item.type)}
                </div>
            )}
            <div className="font-bold text-[13px] text-gray-800 truncate mb-1">{item.title}</div>
            <div className="text-[11px] text-gray-500 line-clamp-2 leading-snug mb-2 flex-1">{item.summary}</div>
            <div className="mt-auto pt-2 border-t border-gray-50 flex items-center justify-between text-[11px] text-gray-400">
                <span className="truncate max-w-[70%] bg-gray-50 px-1.5 py-0.5 rounded">{item.sourceGroup}</span>
                <Download size={12} className="text-gray-300" />
            </div>
        </div>
    );
};
