import React, { useState } from 'react';
import { Search, Sparkles, Clock, Folder, Calendar } from 'lucide-react';

export default function SpaceView() {
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    // 模拟的知识包裹与推荐卡片数据
    const recommendations = [
        { title: '简历与面试模板 (12份)', tag: '最近常搜', match: '98%', icon: <Folder color="#A020F0" /> },
        { title: '期末复习: 交互模型与规范', tag: 'DDL临近', match: '自动唤醒', icon: <Clock color="#FF3B30" /> }
    ];

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setSearchQuery(val);
        if (val.length > 2) {
            setIsSearching(true);
            setTimeout(() => setIsSearching(false), 800);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px 16px' }}>
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{
                    fontSize: '28px', margin: '0 0 8px 0',
                    background: 'var(--aura-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    display: 'flex', alignItems: 'center', gap: '8px'
                }}>
                    闪光空间 <Sparkles size={24} color="#00D2FF" style={{ animation: 'aura-pulse 2s infinite' }} />
                </h1>
                <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '14px' }}>
                    你的第二大脑。直接问我你需要什么。
                </p>
            </div>

            {/* Global AI Search Bar */}
            <div style={{
                position: 'relative', marginBottom: '32px',
                animation: 'slide-up 0.4s ease-out'
            }}>
                <div style={{
                    position: 'absolute', inset: -2, background: 'var(--aura-gradient)',
                    borderRadius: '18px', opacity: searchQuery ? 0.6 : 0.2, filter: 'blur(8px)',
                    transition: 'opacity 0.3s'
                }} />
                <div style={{
                    position: 'relative', background: 'var(--bg-tertiary)', borderRadius: '16px',
                    padding: '16px', display: 'flex', alignItems: 'center', gap: '12px',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    {isSearching ? (
                        <Sparkles size={20} color="#00D2FF" style={{ animation: 'aura-pulse 1s infinite' }} />
                    ) : (
                        <Search size={20} color="var(--text-secondary)" />
                    )}
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={handleSearch}
                        placeholder='例如："帮我找一下上周老师发的建模作业"'
                        style={{
                            background: 'transparent', border: 'none', color: '#FFF', fontSize: '15px',
                            width: '100%', outline: 'none'
                        }}
                    />
                </div>
            </div>

            {/* Context-Aware Recommendations / 场景感知唤醒区 */}
            {!searchQuery ? (
                <div style={{ flex: 1, overflowY: 'auto' }}>
                    <h2 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px 0', color: 'var(--text-primary)' }}>
                        根据你的最近状态，猜你需要
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {recommendations.map((item, idx) => (
                            <div key={idx} className="glass-panel" style={{
                                padding: '20px', borderRadius: '20px', position: 'relative', overflow: 'hidden'
                            }}>
                                <div style={{ position: 'absolute', top: -20, right: -20, opacity: 0.1, transform: 'scale(2)' }}>
                                    {item.icon}
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                    <div style={{
                                        background: 'rgba(255,255,255,0.1)', padding: '4px 12px',
                                        borderRadius: '100px', fontSize: '12px', color: 'var(--text-secondary)',
                                        display: 'flex', alignItems: 'center', gap: '4px'
                                    }}>
                                        {idx === 1 ? <Calendar size={12} /> : null}
                                        {item.tag}
                                    </div>
                                    <div style={{ fontSize: '12px', color: '#00D2FF', fontWeight: 600 }}>{item.match}</div>
                                </div>

                                <h3 style={{ fontSize: '18px', margin: '0 0 8px 0', fontWeight: 500 }}>{item.title}</h3>
                                <p style={{ fontSize: '13px', color: 'var(--text-tertiary)', margin: 0 }}>
                                    基于你的聊天上下文与搜索习惯提取归档
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                /* 检索结果展示区域 */
                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {isSearching ? (
                        <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '40px' }}>
                            <div style={{ animation: 'aura-pulse 1s infinite', color: '#00D2FF', marginBottom: '16px' }}>
                                <Sparkles size={32} />
                            </div>
                            <div>语义匹配中...</div>
                        </div>
                    ) : (
                        <div style={{ animation: 'fade-in 0.3s ease' }}>
                            <div style={{ marginBottom: '16px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                                找到 1 份高度相关资料：
                            </div>
                            <div className="glass-panel" style={{
                                padding: '16px', borderRadius: '16px', display: 'flex', gap: '16px', alignItems: 'center',
                                border: '1px solid rgba(0, 210, 255, 0.3)', boxShadow: 'var(--aura-glow)'
                            }}>
                                <div style={{ padding: '12px', background: 'rgba(0, 210, 255, 0.1)', borderRadius: '12px' }}>
                                    <Folder size={32} color="#00D2FF" />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, marginBottom: '6px' }}>HCI_期末大作业规范_v2.pdf</div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                                        打标: 期末 / 交互设计 / 来源: HCI群
                                    </div>
                                </div>
                            </div>

                            <div style={{
                                marginTop: '24px', background: 'var(--bg-secondary)', padding: '16px', borderRadius: '16px',
                                borderLeft: '4px solid #00D2FF'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: '#00D2FF' }}>
                                    <Sparkles size={16} /> <b>AI 总结回答</b>
                                </div>
                                <p style={{ fontSize: '14px', lineHeight: 1.6, margin: 0, color: 'var(--text-primary)' }}>
                                    找到了，这是上周在【HCI交互设计组】由张老师发送的《期末大作业规范》。里面提到了高难度的交互要求，且 <b>DDL为本周五</b>。你需要立刻开打文件查看详情吗？
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
