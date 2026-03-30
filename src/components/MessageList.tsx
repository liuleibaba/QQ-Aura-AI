
import { ViewState } from '../App';
import { Search, PlusCircle, MessageCircle, User, Compass, PlaySquare } from 'lucide-react';
import AuraCapsule from './AuraCapsule';
import { WakeupItem } from '../mockData';

interface Props {
    onNavigate: (view: ViewState, params?: any) => void;
    globalWakeupData: WakeupItem[];
}

const chats = [
    { id: '1', name: 'HCI 课程群', msg: '老师：我们这节课明天下午...', time: '14:20', unread: 3, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=HCI', pin: true },
    { id: '2', name: '我的电脑', msg: '[文件] 产品需求文档.pdf', time: '12:30', unread: 0, avatar: 'https://api.dicebear.com/7.x/icons/svg?seed=PC', pin: false },
    { id: '3', name: '产品设计基础', msg: '大家注意查收作业', time: '昨天', unread: 0, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=PD', pin: false },
    { id: '4', name: '3D建模资源群', msg: '张三：分享了一个链接', time: '昨天', unread: 12, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=3D', pin: false },
    { id: '5', name: '2027级水群', msg: '今晚吃啥？', time: '星期二', unread: 99, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Water', pin: false },
    { id: '6', name: 'Blender课程群', msg: '渲染出错了求助', time: '星期一', unread: 0, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Blender', pin: false },
];

export default function MessageList({ onNavigate, globalWakeupData }: Props) {
    return (
        <div className="flex flex-col h-full bg-white relative">
            {/* 头部导航 */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0099ff] text-white shrink-0">
                {/* 左上角头像 (新入口) */}
                <div
                    className="w-8 h-8 rounded-full bg-white/20 overflow-hidden shrink-0 cursor-pointer active:scale-95 transition-transform"
                    onClick={() => onNavigate('UserProfile')}
                >
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=mine" alt="avatar" className="w-full h-full object-cover" />
                </div>
                <div className="font-medium text-lg tracking-wide">消息</div>
                <div className="w-8 h-8 flex items-center justify-center shrink-0 cursor-pointer">
                    <PlusCircle size={22} className="text-white" />
                </div>
            </div>

            {/* 搜索框 */}
            <div className="px-3 py-2 bg-gray-50 border-b border-gray-100 shrink-0">
                <div className="flex items-center bg-white rounded-md px-3 py-1.5 border border-gray-200 shadow-sm">
                    <Search size={16} className="text-gray-400 mr-2" />
                    <input
                        type="text"
                        placeholder="搜索"
                        className="w-full text-sm outline-none bg-transparent placeholder-gray-400"
                    />
                </div>
            </div>

            {/* Aura 唤醒胶囊 (Feature 4 & 6) */}
            <AuraCapsule onNavigate={onNavigate} globalWakeupData={globalWakeupData} />

            {/* 聊天列表 */}
            <div className="flex-1 overflow-y-auto pb-16">
                {chats.map((chat) => (
                    <div
                        key={chat.id}
                        className={`flex items-center px-4 py-3 border-b border-gray-50 active:bg-gray-100 transition-colors cursor-pointer ${chat.pin ? 'bg-gray-50' : 'bg-white'}`}
                        onClick={() => chat.id === '1' && onNavigate('Chat')}
                    >
                        <div className="relative shrink-0">
                            <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full border border-gray-100" />
                            {chat.unread > 0 && (
                                <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                                    {chat.unread > 99 ? '99+' : chat.unread}
                                </div>
                            )}
                        </div>
                        <div className="ml-3 flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-1">
                                <h3 className="text-[15px] font-medium text-gray-900 truncate">{chat.name}</h3>
                                <span className="text-xs text-gray-400 shrink-0 ml-2">{chat.time}</span>
                            </div>
                            <p className="text-[13px] text-gray-500 truncate">{chat.msg}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* 底部导航 (还原 QQ 原版) */}
            <div className="absolute bottom-0 left-0 right-0 h-14 bg-white border-t border-gray-100 flex items-center justify-around text-xs shrink-0 z-10">
                <div className="flex flex-col items-center justify-center text-[#0099ff] cursor-pointer w-16">
                    <MessageCircle size={24} className="mb-0.5" />
                    <span>消息</span>
                </div>
                <div className="flex flex-col items-center justify-center text-gray-400 cursor-pointer w-16 hover:text-gray-600">
                    <User size={24} className="mb-0.5" />
                    <span>联系人</span>
                </div>
                <div className="flex flex-col items-center justify-center text-gray-400 cursor-pointer w-16 hover:text-gray-600">
                    <Compass size={24} className="mb-0.5" />
                    <span>动态</span>
                </div>
                <div className="flex flex-col items-center justify-center text-gray-400 cursor-pointer w-16 hover:text-gray-600">
                    <PlaySquare size={24} className="mb-0.5" />
                    <span>频道</span>
                </div>
            </div>
        </div>
    );
}
