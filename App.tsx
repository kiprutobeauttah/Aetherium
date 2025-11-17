import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Page, Theme, Personality } from './types';
import { Layout } from './components/UI';
import ChatPage from './pages/ChatPage';
import ToolsPage from './pages/ToolsPage';
import DashboardPage from './pages/DashboardPage';
import SettingsPage from './pages/SettingsPage';
import { geminiService } from './services/geminiService';
import { Chat } from '@google/genai';


export const ThemeContext = React.createContext<{ theme: Theme; toggleTheme: () => void; }>({
    theme: 'dark',
    toggleTheme: () => {},
});

const App: React.FC = () => {
    const [theme, setTheme] = useState<Theme>('dark');
    const [currentPage, setCurrentPage] = useState<Page>('chat');
    const [personality, setPersonality] = useState<Personality>({
        formality: 50,
        humor: 50,
        empathy: 50,
        creativity: 70,
    });
    const [chat, setChat] = useState<Chat | null>(null);

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        // Add class to body for animated background
        document.body.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    useEffect(() => {
        console.log("Personality updated, creating new chat session:", personality);
        const newChat = geminiService.createChatSession(personality);
        setChat(newChat);
    }, [personality]);

    const toggleTheme = useCallback(() => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    }, []);

    const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

    const renderPage = () => {
        switch (currentPage) {
            case 'chat':
                return <ChatPage chat={chat} />;
            case 'tools':
                return <ToolsPage />;
            case 'dashboard':
                return <DashboardPage />;
            case 'settings':
                return <SettingsPage personality={personality} setPersonality={setPersonality} />;
            default:
                return <ChatPage chat={chat} />;
        }
    };

    return (
        <ThemeContext.Provider value={themeValue}>
            <div className="min-h-screen bg-gray-100 dark:bg-transparent text-gray-800 dark:text-gray-200 transition-colors duration-500">
                <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
                    {renderPage()}
                </Layout>
            </div>
        </ThemeContext.Provider>
    );
};

export default App;