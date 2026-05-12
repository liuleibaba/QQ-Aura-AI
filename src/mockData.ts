// 模拟群聊对话数据和提取结构

export type MessageType = 'text' | 'file' | 'link' | 'notification';

export interface Message {
    id: string;
    sender: 'me' | 'other';
    senderAvatar?: string;
    senderName?: string;
    type: MessageType;
    content: string;
    timestamp: string;
    // 以下为附加信息
    fileName?: string;
    fileSize?: string;
    linkUrl?: string;
    linkTitle?: string;
}

export const messageData: Message[] = [
    {
        id: 'm1',
        sender: 'other',
        senderName: '助教-小王',
        senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang',
        type: 'notification',
        content: '老师：我们这节课明天下午3:00要进行一下大作业中期汇报，请同学们准时参加！',
        timestamp: '14:20'
    },
    {
        id: 'm2',
        sender: 'other',
        senderName: '同学A',
        senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A',
        type: 'text',
        content: '收到',
        timestamp: '14:21'
    },
    {
        id: 'm3',
        sender: 'other',
        senderName: '同学B',
        senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=B',
        type: 'text',
        content: '收到配置',
        timestamp: '14:22'
    },
    {
        id: 'm4',
        sender: 'me',
        type: 'text',
        content: '好的，谢谢通知！',
        timestamp: '14:25'
    },
    {
        id: 'm5',
        sender: 'other',
        senderName: 'HCI 学习委员',
        senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=study',
        type: 'file',
        content: '这是上周的知识点总结',
        fileName: 'HCI期末复习资料.pdf',
        fileSize: '2.4 MB',
        timestamp: '15:10'
    },
    {
        id: 'm6',
        sender: 'other',
        senderName: '同学C',
        senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=C',
        type: 'text',
        content: '谢谢大佬！',
        timestamp: '15:12'
    },
    {
        id: 'm7',
        sender: 'other',
        senderName: '助教-小王',
        senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang',
        type: 'link',
        content: '推荐大家看下这篇最新的文章，对作业很有帮助：',
        linkTitle: '交互设计指南 2026',
        linkUrl: 'https://example.com/hci-guide',
        timestamp: '15:30'
    },
    {
        id: 'm8',
        sender: 'other',
        senderName: '同学A',
        senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A',
        type: 'text',
        content: '收藏了！',
        timestamp: '15:32'
    },
];

// Feature 2: 多层级、多维度的 knowledgeData 结构

export interface KnowledgeItem {
    id: string;
    title: string;
    type: 'pdf' | 'image' | 'text' | 'link';
    size?: string;
    summary: string;
    sourceGroup: string;
    dateStr: string;
    thumbnailUrl?: string; // 支持画廊视图的封面图
}

export interface SmartBundleLevel2 {
    id: string;
    title: string;
    summary: string;
    items: KnowledgeItem[];
}

export interface SmartBundleLevel1 {
    id: string;
    topic: string; // 主题大类名称，如 "HCI人机交互"
    coverImg?: string;
    summary: string;
    totalItems: number;
    subBundles: SmartBundleLevel2[];
}

export const knowledgeData: SmartBundleLevel1[] = [
    {
        id: "bundle-1",
        topic: "HCI人机交互",
        summary: "聚合了 HCI 课程的核心复习资料与大作业指引",
        totalItems: 8,
        subBundles: [
            {
                id: "sub-1-1",
                title: "HCI期末复习资料",
                summary: "往年期末考点与知识点汇总",
                items: [
                    {
                        id: "item-1-1-1",
                        title: "HCI核心概念笔记.pdf",
                        type: "pdf",
                        size: "3.2 MB",
                        summary: "涵盖第一章到第六章理论",
                        sourceGroup: "HCI 课程群",
                        dateStr: "2026-02-20"
                    },
                    {
                        id: "item-1-1-2",
                        title: "复习思维导图.png",
                        type: "image",
                        size: "1.5 MB",
                        summary: "完整的框架梳理图",
                        sourceGroup: "产品设计基础",
                        dateStr: "2026-02-18",
                        thumbnailUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=mindmap&backgroundColor=0099ff"
                    }
                ]
            },
            {
                id: "sub-1-2",
                title: "HCI大作业",
                summary: "关于中期汇报与最终产出的要求标准",
                items: [
                    {
                        id: "item-1-2-1",
                        title: "HCI大作业要求.pdf",
                        type: "pdf",
                        size: "1.1 MB",
                        summary: "老师周一发的作业详细评分标准和提交截至时间",
                        sourceGroup: "HCI 课程群",
                        dateStr: "2026-02-15"
                    },
                    {
                        id: "item-1-2-2",
                        title: "优秀作业参考案例集.pdf",
                        type: "pdf",
                        size: "12 MB",
                        summary: "往届学长 90 分以上的范例",
                        sourceGroup: "HCI 课程群",
                        dateStr: "2026-02-16"
                    }
                ]
            }
        ]
    },
    {
        id: "bundle-2",
        topic: "3D 建模",
        summary: "包含了 Blender 与 Rhino 等多个软件的素材资源",
        totalItems: 45,
        coverImg: "https://api.dicebear.com/7.x/shapes/svg?seed=3DModel&backgroundColor=c084fc",
        subBundles: [
            {
                id: "sub-2-1",
                title: "Blender资源包",
                summary: "高精度材质库与灯光预设",
                items: [
                    {
                        id: "item-2-1-1",
                        title: "室内灯光预设.blend",
                        type: "text", // 用 text 代替专用格式图例
                        size: "45 MB",
                        summary: "用于室内设计的全局光照包",
                        sourceGroup: "Blender课程群",
                        dateStr: "2026-02-12"
                    }
                ]
            },
            {
                id: "sub-2-2",
                title: "Rhino学习课件",
                summary: "NURBS 基础建模指引",
                items: [
                    {
                        id: "item-2-2-1",
                        title: "Rhino 快捷键大全.pdf",
                        type: "pdf",
                        size: "0.5 MB",
                        summary: "基础命令与组合操作",
                        sourceGroup: "3D建模资源群",
                        dateStr: "2026-02-10"
                    }
                ]
            },
            {
                id: "sub-2-3",
                title: "Web 3D 开发",
                summary: "前端图形引擎教程与指北",
                items: [
                    {
                        id: "item-2-3-1",
                        title: "Three.js 与 3D 空间交互开发开发指南.pdf",
                        type: "pdf",
                        size: "18 MB",
                        summary: "包含丰富的基础案例和渲染管线解析",
                        sourceGroup: "前端图形学交流群",
                        dateStr: "2026-02-21"
                    }
                ]
            }
        ]
    },
    {
        id: "bundle-3",
        topic: "产品与求职",
        summary: "涵盖了产品经理笔面试指南及优秀简历模板",
        totalItems: 12,
        coverImg: "https://api.dicebear.com/7.x/shapes/svg?seed=PM&backgroundColor=f59e0b",
        subBundles: [
            {
                id: "sub-3-1",
                title: "秋招直通车",
                summary: "互联网大厂面试真题与技巧",
                items: [
                    {
                        id: "item-3-1-1",
                        title: "大厂产品经理面试技巧与简历模板.pdf",
                        type: "pdf",
                        size: "5.5 MB",
                        summary: "腾讯/字节/阿里高频考点大集合",
                        sourceGroup: "2027笔面内推群",
                        dateStr: "2026-02-22"
                    }
                ]
            }
        ]
    }
];

// Feature 4: 任务驱动的主动唤醒数据
export interface WakeupItem {
    id: string;
    type: 'ddl' | 'intent' | 'frequent' | 'highlight';
    title: string;
    subtitle?: string;
    keyword?: string; // 用于跳转 SpaceHome 后自动搜索和锚点高亮
    dueDateStr?: string; // DDL 特有：绝对 ISO 时间字符串或相对时间标识
    docCount?: number;   // DDL 特有：关联文档数量
    // highlight 特有字段：本周闪光点
    highlightTopic?: string;     // 主题名，如 "3D建模"
    highlightPercent?: number;   // 占比百分比，如 48
    highlightCount?: number;     // 本周存入数量，如 15
}

export let wakeupData: WakeupItem[] = [
    {
        id: 'w4',
        type: 'highlight',
        title: '本周闪光点：3D建模',
        keyword: '3D',
        highlightTopic: '3D建模',
        highlightPercent: 48,
        highlightCount: 15
    },
    {
        id: 'w2',
        type: 'intent',
        title: '猜你需要：大厂产品经理面试技巧与简历模板',
        subtitle: '基于近期高频搜索“简历”',
        keyword: '面试技巧'
    },
    {
        id: 'w3',
        type: 'frequent',
        title: '最近常看：Three.js 与 3D 空间交互开发指南',
        keyword: 'Three.js'
    }
];

// 本周闪光点的来源列表（用于置顶卡片展开后展示）
export interface HighlightSourceItem {
    id: string;
    title: string;
    sourceGroup: string;
    dateStr: string;
    type: 'pdf' | 'image' | 'text' | 'link';
}

export const weeklyHighlightSources: HighlightSourceItem[] = [
    { id: 'hs1', title: 'Three.js 与 3D 空间交互开发指南.pdf', sourceGroup: '前端图形学交流群', dateStr: '2026-05-04', type: 'pdf' },
    { id: 'hs2', title: 'Blender 室内灯光预设.blend', sourceGroup: 'Blender课程群', dateStr: '2026-05-04', type: 'text' },
    { id: 'hs3', title: 'Rhino 快捷键大全.pdf', sourceGroup: '3D建模资源群', dateStr: '2026-05-03', type: 'pdf' },
    { id: 'hs4', title: 'NURBS 建模实战案例.pdf', sourceGroup: '3D建模资源群', dateStr: '2026-05-03', type: 'pdf' },
    { id: 'hs5', title: 'Three.js 性能优化技巧.link', sourceGroup: '前端图形学交流群', dateStr: '2026-05-02', type: 'link' },
    { id: 'hs6', title: '低多边形角色模型素材包.zip', sourceGroup: 'Blender课程群', dateStr: '2026-05-02', type: 'text' },
    { id: 'hs7', title: '次世代材质制作流程.pdf', sourceGroup: 'Blender课程群', dateStr: '2026-05-01', type: 'pdf' },
    { id: 'hs8', title: 'WebGL 着色器入门图解.png', sourceGroup: '前端图形学交流群', dateStr: '2026-05-01', type: 'image' },
    { id: 'hs9', title: '3D 打印模型修复指南.pdf', sourceGroup: '3D建模资源群', dateStr: '2026-04-30', type: 'pdf' },
    { id: 'hs10', title: 'Cinema 4D 动画基础.pdf', sourceGroup: '3D建模资源群', dateStr: '2026-04-30', type: 'pdf' },
    { id: 'hs11', title: 'GLSL 着色语言速查表.png', sourceGroup: '前端图形学交流群', dateStr: '2026-04-29', type: 'image' },
    { id: 'hs12', title: 'Substance Painter 贴图工作流.link', sourceGroup: 'Blender课程群', dateStr: '2026-04-29', type: 'link' },
    { id: 'hs13', title: 'PBR 材质原理详解.pdf', sourceGroup: 'Blender课程群', dateStr: '2026-04-28', type: 'pdf' },
    { id: 'hs14', title: '3D 资产命名规范.pdf', sourceGroup: '3D建模资源群', dateStr: '2026-04-28', type: 'pdf' },
    { id: 'hs15', title: 'Three.js 后处理特效集.link', sourceGroup: '前端图形学交流群', dateStr: '2026-04-27', type: 'link' }
];
