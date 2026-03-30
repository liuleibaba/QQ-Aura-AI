import { useState } from 'react';
import MessageList from './components/MessageList';
import ChatWindow from './components/ChatWindow';
import SpaceHome from './components/SpaceHome';
import UserProfile from './components/UserProfile';
import { wakeupData, WakeupItem } from './mockData';

export type ViewState = 'MessageList' | 'Chat' | 'ChatInfo' | 'AuraScanner' | 'AuraResult' | 'SpaceHome' | 'UserProfile';

function App() {
    const [currentView, setCurrentView] = useState<ViewState>('MessageList');
    const [viewParams, setViewParams] = useState<any>(null);

    // Feature 6: 全局联动架构 - 将打散在各组件的任务队列托管收口
    const [globalWakeupData, setGlobalWakeupData] = useState<WakeupItem[]>(wakeupData);

    // 导航函数
    const navigateTo = (view: ViewState, params?: any) => {
        setCurrentView(view);
        if (params !== undefined) {
            setViewParams(params);
        } else {
            setViewParams(null); // 如果没有传新参数，则清空
        }
    };

    return (
        <div className="w-full max-w-md h-[100dvh] mx-auto bg-gray-50 flex flex-col overflow-hidden shadow-2xl relative">
            {currentView === 'MessageList' && <MessageList onNavigate={navigateTo} globalWakeupData={globalWakeupData} />}
            {currentView === 'UserProfile' && <UserProfile onNavigate={navigateTo} />}
            {currentView === 'SpaceHome' && <SpaceHome onNavigate={navigateTo} initialParams={viewParams} globalWakeupData={globalWakeupData} setGlobalWakeupData={setGlobalWakeupData} />}
            {(currentView === 'Chat' || currentView === 'ChatInfo' || currentView === 'AuraScanner' || currentView === 'AuraResult') && (
                <ChatWindow
                    currentView={currentView}
                    onNavigate={navigateTo}
                    setGlobalWakeupData={setGlobalWakeupData}
                />
            )}
        </div>
    );
}

export default App;
