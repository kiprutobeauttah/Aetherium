import React from 'react';
import { GlassCard, ThemeToggle, Slider } from '../components/UI';
import { Personality } from '../types';

interface SettingsPageProps {
    personality: Personality;
    setPersonality: React.Dispatch<React.SetStateAction<Personality>>;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ personality, setPersonality }) => {
    
    const handleSliderChange = (trait: keyof Personality) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setPersonality(prev => ({
            ...prev,
            [trait]: parseInt(e.target.value, 10),
        }));
    };

    return (
        <div>
            <h1 className="text-4xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-8">Settings</h1>

            <GlassCard>
                <h2 className="text-2xl font-orbitron font-semibold mb-6 text-cyan-400">Interface</h2>
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-bold">Theme</h3>
                        <p className="text-sm text-gray-400">Switch between light and dark visual modes.</p>
                    </div>
                    <ThemeToggle />
                </div>
            </GlassCard>

            <GlassCard className="mt-8">
                <h2 className="text-2xl font-orbitron font-semibold mb-6 text-cyan-400">AI Personality Matrix</h2>
                 <p className="text-sm text-gray-400 mb-6">Calibrate the core personality traits of the Aetherium AI. Changes will initiate a cognitive realignment.</p>
                <div className="space-y-6">
                    <Slider label="Formality" value={personality.formality} onChange={handleSliderChange('formality')} />
                    <Slider label="Humor" value={personality.humor} onChange={handleSliderChange('humor')} />
                    <Slider label="Empathy" value={personality.empathy} onChange={handleSliderChange('empathy')} />
                    <Slider label="Creativity" value={personality.creativity} onChange={handleSliderChange('creativity')} />
                </div>
            </GlassCard>

             <GlassCard className="mt-8">
                <h2 className="text-2xl font-orbitron font-semibold mb-6 text-cyan-400">About</h2>
                <div className="space-y-4 text-gray-300">
                    <p>
                        <span className="font-bold text-cyan-400">Aetherium AI Console v1.0.0</span> is a next-generation human-computer interface powered by the Gemini series large language model. 
                    </p>
                    <p>
                        It provides access to a comprehensive suite of advanced analytical, communicational, and systemic tools through a natural language interface. The console is designed for high-efficiency operation in complex, data-rich environments.
                    </p>
                </div>
            </GlassCard>
        </div>
    );
};

export default SettingsPage;