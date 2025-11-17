import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Chat, FunctionCall } from '@google/genai';
import { Message } from '../types';
import { geminiService } from '../services/geminiService';
import Icon from '../components/Icons';
import { NeumorphicButton } from '../components/UI';

const ToolCallDisplay: React.FC<{ functionCall: FunctionCall }> = ({ functionCall }) => {
    return (
        <div className="bg-gray-200 dark:bg-gray-800 rounded-lg p-3 my-2 border border-cyan-500/50">
            <div className="flex items-center gap-2 text-sm font-semibold text-cyan-500">
                <Icon name="tool" className="w-4 h-4"/>
                <span>Tool Call: {functionCall.name}</span>
            </div>
            <pre className="text-xs text-gray-600 dark:text-gray-400 mt-2 bg-black/20 p-2 rounded-md overflow-x-auto">
                {JSON.stringify(functionCall.args, null, 2)}
            </pre>
        </div>
    );
};

const ToolResultDisplay: React.FC<{ result: any }> = ({ result }) => {
    const [copied, setCopied] = useState(false);
    const resultString = JSON.stringify(result, null, 2);

    const handleCopy = () => {
        navigator.clipboard.writeText(resultString);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-gray-200 dark:bg-gray-800 rounded-lg p-3 my-2 border border-green-500/50 relative">
            <div className="flex items-center gap-2 text-sm font-semibold text-green-500">
                <Icon name="check" className="w-4 h-4"/>
                <span>Tool Result</span>
            </div>
             <pre className="text-xs text-gray-600 dark:text-gray-400 mt-2 bg-black/20 p-2 rounded-md overflow-x-auto">
                {resultString}
            </pre>
            <button onClick={handleCopy} className="absolute top-2 right-2 p-1 text-gray-400 hover:text-white rounded-md bg-white/10 dark:bg-black/20">
                {copied ? <Icon name="check" className="w-4 h-4 text-green-500" /> : <Icon name="copy" className="w-4 h-4" />}
            </button>
        </div>
    );
};

interface ChatPageProps {
    chat: Chat | null;
}

const ChatPage: React.FC<ChatPageProps> = ({ chat }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMessages([
            { id: '0', role: 'model', text: 'Aetherium AI online. How may I assist you?' }
        ]);
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = useCallback(async () => {
        if (!input.trim() || !chat || isLoading) return;

        const userMessage: Message = { id: Date.now().toString(), role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            let stream = await chat.sendMessageStream({ message: input });

            let modelResponse = '';
            let functionCalls: any[] = [];
            
            for await (const chunk of stream) {
                if (chunk.functionCalls) {
                    functionCalls.push(...chunk.functionCalls);
                }
                modelResponse += chunk.text;
                setMessages(prev => {
                    const lastMessage = prev[prev.length - 1];
                    if (lastMessage.role === 'model') {
                        return [...prev.slice(0, -1), { ...lastMessage, text: modelResponse, toolCalls: functionCalls }];
                    }
                    return [...prev, { id: `${Date.now()}-model`, role: 'model', text: modelResponse, toolCalls: functionCalls }];
                });
            }

            if(functionCalls.length > 0) {
                 for(const fc of functionCalls) {
                    const toolResult = await geminiService.mockExecuteTool(fc.name, fc.args);
                    const systemMessage: Message = {
                        id: `${Date.now()}-system`,
                        role: 'system',
                        text: `Executing tool: ${fc.name}`,
                        toolResult: toolResult
                    };
                    setMessages(prev => [...prev, systemMessage]);
                    
                    stream = await chat.sendMessageStream({
                        message: `Tool ${fc.name} executed. Result: ${JSON.stringify(toolResult)}`,
                    });
                    
                    modelResponse = '';
                     for await (const chunk of stream) {
                        modelResponse += chunk.text;
                        setMessages(prev => {
                            const lastMessage = prev[prev.length - 1];
                            if (lastMessage.role === 'model' && lastMessage.id.startsWith(`${Date.now()}`)) { // Ensure we're updating the right one
                                return [...prev.slice(0, -1), { ...lastMessage, text: modelResponse }];
                            }
                            return [...prev, { id: `${Date.now()}-model-tool`, role: 'model', text: modelResponse }];
                        });
                    }
                 }
            }


        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => [...prev, { id: `${Date.now()}-error`, role: 'model', text: 'An error occurred. Please check the console.' }]);
        } finally {
            setIsLoading(false);
        }
    }, [input, chat, isLoading]);

    if (!chat) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <Icon name="cpu" className="w-12 h-12 text-cyan-500 mx-auto animate-pulse" />
                    <p className="mt-4 text-lg font-semibold text-gray-400">Initializing Cognitive Core...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full bg-transparent">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex items-start gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role !== 'user' && (
                             <div className="w-8 h-8 rounded-full flex items-center justify-center bg-cyan-500/20 text-cyan-400">
                                <Icon name={msg.role === 'model' ? 'bot' : 'tool'} className="w-5 h-5"/>
                            </div>
                        )}
                        <div className={`max-w-xl p-4 rounded-2xl ${
                            msg.role === 'user' 
                                ? 'bg-blue-600/30 text-white rounded-br-none' 
                                : 'bg-gray-500/20 text-gray-300 rounded-bl-none'
                        }`}>
                           <p className="whitespace-pre-wrap">{msg.text}</p>
                            {msg.toolCalls && msg.toolCalls.map((fc, index) => (
                                <ToolCallDisplay key={index} functionCall={fc} />
                            ))}
                            {msg.toolResult && (
                                <ToolResultDisplay result={msg.toolResult} />
                            )}
                        </div>
                         {msg.role === 'user' && (
                             <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-500/20 text-blue-400">
                                <Icon name='user' className="w-5 h-5"/>
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                     <div className="flex items-start gap-4 justify-start">
                         <div className="w-8 h-8 rounded-full flex items-center justify-center bg-cyan-500/20 text-cyan-400">
                            <Icon name='bot' className="w-5 h-5 animate-pulse"/>
                        </div>
                        <div className="max-w-xl p-4 rounded-2xl bg-gray-500/20 text-gray-300 rounded-bl-none">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-75"></div>
                                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-150"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Message Aetherium..."
                        disabled={isLoading}
                        className={`w-full pl-4 pr-16 py-3 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-black/40 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300 ${isLoading ? 'glowing-input' : ''}`}
                    />
                    <div className="absolute inset-y-0 right-2 flex items-center">
                        <NeumorphicButton onClick={handleSend} disabled={isLoading || !input.trim()}>
                            <Icon name="send" className="w-5 h-5" />
                        </NeumorphicButton>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;