import { FunctionDeclaration } from '@google/genai';

export type Theme = 'light' | 'dark';

export type Page = 'chat' | 'tools' | 'dashboard' | 'settings';

export interface Message {
    id: string;
    role: 'user' | 'model' | 'system';
    text: string;
    toolCalls?: any[];
    toolResult?: any;
}

export interface Tool {
    name: string;
    description: string;
    declaration: FunctionDeclaration;
    category: 'Data & Analysis' | 'Communication' | 'System Control' | 'Creative & Utility' | 'World Simulation' | 'Advanced Logic' | 'Real-time Data';
}

export interface Personality {
    formality: number;
    humor: number;
    empathy: number;
    creativity: number;
}