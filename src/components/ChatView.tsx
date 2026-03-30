import { useState } from 'react';
import { Sparkles, FileText, ChevronLeft, MoreHorizontal, CheckCircle2 } from 'lucide-react';

export default function ChatView() {
    const [showMenuId, setShowMenuId] = useState<number | null>(null);
    const [showAuraPopup, setShowAuraPopup] = useState(false);
    const [processing, setProcessing] = useState(false);

    const messages = [
        { id: 1, type: 'text', sender: 'AI小助手', content: '欢迎加入HCI交互设计组！大家记得本周五交原型线框图哦～', isMe: false },
        { id: 2, type: 'text', sender: 'Me', content: '收到，马上开始画。', isMe: true },
        { id: 3, type: 'file', sender: '张老师', filename: 'HCI_期末大作业规范_v2.pdf', size: '2.4MB', isMe: false, isImportant: true }
    ];

    const handleLongPress = (id: number) => {
        setShowMenuId(id);
    };

    const handleSaveToAura = () => {
        setShowMenuId(null);
        setShowAuraPopup(true);
        setProcessing(true);

        // 模拟 AI 提取过程
        setTimeout(() => {
            setProcessing(false);
            setTimeout(() => setShowAuraPopup(false), 2000);
        }, 1500);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
            {/* Header */}
            <div className="glass-panel" style={{
                padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 10
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ChevronLeft size={24} color="var(--text-primary)" />
                    <span style={{ fontSize: '18px', fontWeight: 600 }}>HCI交互设计组(12)</span>
                </div>
                <MoreHorizontal size={24} color="var(--text-primary)" />
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
                {messages.map((msg) => (
                    <div key={msg.id} style={{
                        display: 'flex',
                        flexDirection: msg.isMe ? 'row-reverse' : 'row',
                        gap: '12px',
                        alignItems: 'flex-start'
                    }}>
                        {/* Avatar */}
                        <div style={{
                            width: '40px', height: '40px', borderRadius: '50%',
                            backgroundColor: msg.isMe ? '#00D2FF' : 'var(--bg-tertiary)',
                            display: 'flex', justifyContent: 'center', alignItems: 'center',
                            fontWeight: 'bold', flexShrink: 0
                        }}>
                            {msg.sender[0]}
                        </div>

                        {/* Bubble Container */}
                        <div style={{ position: 'relative', maxWidth: '75%' }}>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px', textAlign: msg.isMe ? 'right' : 'left' }}>
                                {msg.sender}
                            </div>

                            {/* Message Content */}
                            <div
                                style={{
                                    backgroundColor: msg.isMe ? '#3A7BD5' : 'var(--bg-secondary)',
                                    padding: '12px 16px',
                                    borderRadius: msg.isMe ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
                                    cursor: 'pointer',
                                    border: msg.isImportant ? '1px solid rgba(0, 210, 255, 0.3)' : '1px solid transparent',
                                    boxShadow: msg.isImportant ? 'var(--aura-glow)' : 'none',
                                    position: 'relative',
                                    transition: 'transform 0.2s',
                                    transform: showMenuId === msg.id ? 'scale(0.98)' : 'scale(1)'
                                }}
                                onContextMenu={(e) => { e.preventDefault(); handleLongPress(msg.id); }}
                                onClick={() => setShowMenuId(null)}
                            >
                                {/* 智能提示小亮点 */}
                                {msg.isImportant && (
                                    <div style={{ position: 'absolute', top: '-6px', right: '-6px', color: '#00D2FF', animation: 'aura-pulse 2s infinite' }}>
                                        <Sparkles size={16} fill="#00D2FF" />
                                    </div>
                                )}

                                {msg.type === 'text' ? (
                                    <div style={{ lineHeight: 1.5 }}>{msg.content}</div>
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{ padding: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}>
                                            <FileText size={24} color="#FFF" />
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 500, marginBottom: '4px', wordBreak: 'break-all' }}>{msg.filename}</div>
                                            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{msg.size}</div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* 长按菜单弹出 */}
                            {showMenuId === msg.id && (
                                <div style={{
                                    position: 'absolute', top: '100%', left: msg.isMe ? 'auto' : 0, right: msg.isMe ? 0 : 'auto',
                                    marginTop: '8px', background: 'rgba(30,34,41,0.95)', backdropFilter: 'blur(20px)',
                                    borderRadius: '16px', padding: '8px', zIndex: 50,
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    display: 'flex', gap: '4px', animation: 'slide-up 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                                }}>
                                    <button style={{
                                        background: 'transparent', border: 'none', color: '#FFF', padding: '8px 16px',
                                        borderRadius: '8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
                                    }}>
                                        <span>转发</span>
                                    </button>
                                    <button
                                        onClick={handleSaveToAura}
                                        style={{
                                            background: 'var(--aura-gradient)', border: 'none', color: '#FFF', padding: '8px 16px',
                                            borderRadius: '8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                                            fontWeight: 600, boxShadow: 'var(--aura-glow)'
                                        }}>
                                        <Sparkles size={18} />
                                        <span>闪光空间</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* 点击存入后的 AI 提取动画浮层 */}
            {showAuraPopup && (
                <div style={{
                    position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100,
                    animation: 'fade-in 0.3s ease'
                }}>
                    <div style={{
                        background: 'var(--bg-tertiary)', padding: '32px', borderRadius: '24px',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
                        width: '80%', border: '1px solid var(--border-color)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
                    }}>
                        {processing ? (
                            <>
                                <div style={{ color: '#00D2FF', animation: 'aura-pulse 1s infinite' }}>
                                    <Sparkles size={48} />
                                </div>
                                <h3 style={{ margin: 0 }}>AI 正在萃取核心知识...</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0, textAlign: 'center' }}>
                                    提取实体: <span style={{ color: '#FFF' }}>期末规范, 交互设计</span><br />
                                    识别时间: <span style={{ color: '#FF3B30' }}>本周五 (DDL)</span>
                                </p>
                            </>
                        ) : (
                            <>
                                <CheckCircle2 size={48} color="#34C759" />
                                <h3 style={{ margin: 0 }}>已安全存入闪光空间</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: 0 }}>已自动加入【HCI交互课】主题包</p>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* 底部输入框占位 */}
            <div className="glass-panel" style={{ padding: '12px 16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{
                    flex: 1, height: '40px', backgroundColor: 'var(--bg-tertiary)',
                    borderRadius: '20px', padding: '0 16px', display: 'flex', alignItems: 'center',
                    color: 'var(--text-secondary)', fontSize: '14px'
                }}>
                    发送消息... (试试长按带有闪烁星标的文件)
                </div>
            </div>
        </div>
    );
}
