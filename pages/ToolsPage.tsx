import React, { useMemo, useState } from 'react';
import { GlassCard } from '../components/UI';
import { tools } from '../data/tools';
import { Tool } from '../types';
import Icon from '../components/Icons';

const ToolCard: React.FC<{ tool: Tool }> = ({ tool }) => (
    <GlassCard className="h-full flex flex-col">
        <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/20 rounded-full">
                <Icon name="tools" className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="font-orbitron text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">{tool.name}</h3>
        </div>
        <p className="text-sm text-gray-300 mt-3 flex-grow">{tool.description}</p>
        <div className="mt-4 text-xs font-semibold text-cyan-500 bg-cyan-900/50 self-start px-2 py-1 rounded-full">
            {tool.category}
        </div>
    </GlassCard>
);

const ToolsPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTools = useMemo(() => {
        return tools.filter(tool =>
            tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tool.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const groupedTools = useMemo(() => {
        return filteredTools.reduce((acc, tool) => {
            (acc[tool.category] = acc[tool.category] || []).push(tool);
            return acc;
        }, {} as Record<string, Tool[]>);
    }, [filteredTools]);
    
    const categories = ['Real-time Data', ...Object.keys(groupedTools).filter(c => c !== 'Real-time Data').sort()];

    return (
        <div className="h-full flex flex-col">
            <header className="mb-8">
                <h1 className="text-4xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Tool Directory</h1>
                <p className="mt-2 text-gray-400">Browse the {tools.length} available system functions.</p>
                <div className="mt-6 relative">
                     <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search tools..."
                        className="w-full max-w-lg pl-10 pr-4 py-2 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-black/40 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                       <Icon name="tools" className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
            </header>
            <div className="flex-1 overflow-y-auto pr-2">
                {categories.length > 0 ? categories.map(category => (
                    groupedTools[category] && (
                        <section key={category} className="mb-8">
                            <h2 className="text-2xl font-orbitron font-semibold mb-4 text-cyan-400">{category}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {groupedTools[category].map(tool => (
                                    <ToolCard key={tool.name} tool={tool} />
                                ))}
                            </div>
                        </section>
                    )
                )) : (
                     <div className="text-center py-16">
                        <p className="text-gray-400">No tools found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ToolsPage;