import React, { useContext, useState } from 'react';
import { Page, Theme } from '../types';
import Icon from './Icons';
import { ThemeContext } from '../App';

// --- Theme Toggle ---
export const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <button
            onClick={toggleTheme}
            className="relative w-16 h-8 rounded-full p-1 bg-gray-200 dark:bg-gray-700 transition-colors duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50"
        >
            <div className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ease-in-out transform dark:translate-x-8 flex items-center justify-center">
                {theme === 'light' ? <Icon name="sun" className="text-yellow-500"/> : <Icon name="moon" className="text-blue-300"/>}
            </div>
        </button>
    );
};

// --- Neumorphic Button ---
interface NeumorphicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}
export const NeumorphicButton: React.FC<NeumorphicButtonProps> = ({ children, ...props }) => {
    return (
        <button
            {...props}
            className="px-4 py-2 rounded-lg font-bold transition-all duration-200 ease-in-out
                       text-cyan-800 dark:text-cyan-300
                       bg-gray-200 dark:bg-gray-800
                       shadow-[4px_4px_8px_#a8a8a8,-4px_-4px_8px_#ffffff]
                       dark:shadow-[4px_4px_8px_#000000,-4px_-4px_8px_#2c2c2c]
                       active:shadow-[inset_4px_4px_8px_#a8a8a8,inset_-4px_-4px_8px_#ffffff]
                       dark:active:shadow-[inset_4px_4px_8px_#000000,inset_-4px_-4px_8px_#2c2c2c]
                       disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {children}
        </button>
    );
};

// --- Glass Card ---
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}
export const GlassCard: React.FC<GlassCardProps> = ({ children, className }) => {
    return (
        <div className={`relative p-6 rounded-2xl overflow-hidden bg-white/20 dark:bg-black/20 backdrop-blur-xl border border-white/30 dark:border-black/30 ${className}`}>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent dark:from-white/10 dark:to-transparent"></div>
             <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-radial from-cyan-500/30 via-transparent to-transparent animate-[spin_10s_linear_infinite]"></div>
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

// --- Slider ---
interface SliderProps {
    label: string;
    value: number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export const Slider: React.FC<SliderProps> = ({ label, value, onChange }) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <label className="font-semibold text-gray-300">{label}</label>
                <span className="text-lg font-orbitron font-bold text-cyan-400">{value}</span>
            </div>
            <input
                type="range"
                min="0"
                max="100"
                value={value}
                onChange={onChange}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
        </div>
    )
}

// --- Sidebar ---
interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}
const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
    const navItems: { id: Page; name: string; icon: 'chat' | 'tools' | 'dashboard' | 'settings' }[] = [
        { id: 'chat', name: 'Console', icon: 'chat' },
        { id: 'tools', name: 'Tool Directory', icon: 'tools' },
        { id: 'dashboard', name: 'System Status', icon: 'dashboard' },
        { id: 'settings', name: 'Settings', icon: 'settings' },
    ];
    
    return (
        <aside className="w-16 md:w-64 bg-black/10 dark:bg-white/5 backdrop-blur-lg p-2 md:p-4 flex flex-col h-full border-r border-white/20 dark:border-black/40 transition-all duration-300">
            <div className="flex items-center justify-center md:justify-start mb-10">
                 <Icon name="cpu" className="w-8 h-8 text-cyan-500" />
                 <h1 className="hidden md:block ml-2 text-xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                    AETHERIUM
                 </h1>
            </div>
            <nav className="flex-1 space-y-2">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setCurrentPage(item.id)}
                        className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 ${
                            currentPage === item.id 
                            ? 'bg-cyan-500/20 text-cyan-400' 
                            : 'text-gray-500 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-black/20 hover:text-cyan-500 dark:hover:text-cyan-400'
                        }`}
                    >
                        <Icon name={item.icon} className="w-6 h-6" />
                        <span className="hidden md:block ml-4 font-semibold">{item.name}</span>
                    </button>
                ))}
            </nav>
            <div className="hidden md:block mt-auto">
              <p className="text-xs text-center text-gray-500">v1.0.0 - Gemini Core</p>
            </div>
        </aside>
    );
};


// --- Layout ---
interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}
export const Layout: React.FC<LayoutProps> = ({ children, currentPage, setCurrentPage }) => {
    return (
        <div className="flex h-screen">
            <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                {children}
            </main>
        </div>
    );
};