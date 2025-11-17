
import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/UI';
import Icon from '../components/Icons';

const StatCard: React.FC<{ title: string; value: string; unit: string; icon: React.ReactNode; color: string }> = ({ title, value, unit, icon, color }) => (
    <GlassCard>
        <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full bg-${color}-500/20 text-${color}-400`}>
                {icon}
            </div>
            <div>
                <p className="text-sm text-gray-400">{title}</p>
                <p className="text-2xl font-orbitron font-bold">
                    {value} <span className="text-base text-gray-300">{unit}</span>
                </p>
            </div>
        </div>
    </GlassCard>
);

const ProgressBar: React.FC<{ label: string; percentage: number; color: string }> = ({ label, percentage, color }) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold">{label}</span>
            <span className={`text-sm font-orbitron font-bold text-${color}-400`}>{percentage.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-700/50 rounded-full h-2.5">
            <div className={`bg-gradient-to-r from-${color}-500 to-${color}-400 h-2.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
        </div>
    </div>
);


const DashboardPage: React.FC = () => {
    const [stats, setStats] = useState({
        coreLoad: 75.3,
        networkLatency: 12.5,
        subspaceFlux: 98.2,
        toolCalls: 1337,
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                coreLoad: Math.max(10, Math.min(99, prev.coreLoad + (Math.random() - 0.5) * 5)),
                networkLatency: Math.max(2, Math.min(50, prev.networkLatency + (Math.random() - 0.5) * 2)),
                subspaceFlux: Math.max(90, Math.min(100, prev.subspaceFlux + (Math.random() - 0.5) * 0.5)),
                toolCalls: prev.toolCalls + (Math.random() > 0.8 ? 1 : 0),
            }));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-full">
            <h1 className="text-4xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-8">System Status</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="AI Core Load" value={stats.coreLoad.toFixed(1)} unit="%" icon={<Icon name="cpu" className="w-6 h-6"/>} color="cyan"/>
                <StatCard title="Network Latency" value={stats.networkLatency.toFixed(1)} unit="ms" icon={<Icon name="send" className="w-6 h-6"/>} color="blue"/>
                <StatCard title="Subspace Flux" value={stats.subspaceFlux.toFixed(1)} unit="%" icon={<Icon name="dashboard" className="w-6 h-6"/>} color="indigo"/>
                <StatCard title="Tool Calls (Cycle)" value={stats.toolCalls.toLocaleString()} unit="" icon={<Icon name="tools" className="w-6 h-6"/>} color="purple"/>
            </div>

            <GlassCard>
                <h2 className="text-2xl font-orbitron font-semibold mb-6 text-cyan-400">Core Subsystems</h2>
                <div className="space-y-6">
                    <ProgressBar label="Cognitive Matrix" percentage={stats.coreLoad} color="cyan" />
                    <ProgressBar label="Heuristic Processor" percentage={Math.min(99, stats.coreLoad * 1.2)} color="blue" />
                    <ProgressBar label="Quantum Entanglement Comms" percentage={100 - (stats.networkLatency/50 * 100)} color="indigo" />
                    <ProgressBar label="Tool Integration Layer" percentage={89.7} color="purple" />
                </div>
            </GlassCard>
             <div className="text-center text-sm text-gray-500 mt-8">
                Live data stream from Aetherium Core. All systems nominal.
            </div>
        </div>
    );
};

export default DashboardPage;
