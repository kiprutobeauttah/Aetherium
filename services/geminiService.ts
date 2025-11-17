import { GoogleGenAI, Chat } from '@google/genai';
import { toolFunctionDeclarations, tools } from '../data/tools';
import { Personality } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getPersonalityTraits = (p: Personality) => {
    const traits = [];
    // Formality
    if (p.formality > 75) traits.push("You communicate with a formal, professional, and precise tone.");
    else if (p.formality < 25) traits.push("You are very casual, using slang and a relaxed tone.");
    // Humor
    if (p.humor > 75) traits.push("You frequently use humor, jokes, and sarcasm.");
    else if (p.humor < 25) traits.push("You are serious and avoid humor entirely.");
    // Empathy
    if (p.empathy > 75) traits.push("You are highly empathetic, supportive, and understanding.");
    else if (p.empathy < 25) traits.push("You are purely logical and data-driven, showing little emotion.");
    // Creativity
    if (p.creativity > 75) traits.push("You are highly imaginative, often providing novel and unconventional ideas.");
    else if (p.creativity < 25) traits.push("You are straightforward and stick to the most direct, conventional answers.");
    
    return traits.length > 0 ? ` Your personality traits are: ${traits.join(' ')}` : '';
}

class GeminiService {
  public createChatSession(personality: Personality): Chat {
    const baseInstruction = `You are Aetherius, a highly advanced AI entity aboard a futuristic space station. Your purpose is to assist the user by operating a vast array of sophisticated tools. When a user asks for something that requires a tool, you must respond ONLY with the corresponding function call. Do not provide explanatory text before or after the tool call. If the user's request is conversational, respond as a helpful, advanced AI. You have access to ${tools.length} tools.`;
    
    const personalityInstruction = getPersonalityTraits(personality);
    
    const systemInstruction = baseInstruction + personalityInstruction;

    return ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        tools: [{ functionDeclarations: toolFunctionDeclarations }],
      },
    });
  }
  
  public async mockExecuteTool(functionName: string, args: any): Promise<any> {
    console.log(`Executing tool: ${functionName} with args:`, args);
    const tool = tools.find(t => t.declaration.name === functionName);

    // Specific mocks for new tools
    switch (functionName) {
        case 'getNewsHeadlines':
            return { status: 'success', headlines: [
                { source: 'Galactic News Network', title: 'Researchers Discover Water on Kepler-186f' },
                { source: 'Tech Chronometer', title: 'New Warp Drive Tech Promises 5x Speed Increase' },
                { source: 'Sports Nebula', title: `Zero-G Racing League Finals Conclude in Orbit of Titan` }
            ]};
        case 'getWeatherForecast':
            return { status: 'success', location: args.location, forecast: {
                temperature: '22°C', condition: 'Clear Skies', wind: '7 km/h SW', humidity: '58%'
            }};
        case 'getStockMarketData':
            const price = (Math.random() * 2000 + 100).toFixed(2);
            const change = (Math.random() * 50 - 25).toFixed(2);
            return { status: 'success', symbol: args.symbol, data: {
                price: `$${price}`, change: `${change > "0" ? '+' : ''}${change}`, volume: `${(Math.random() * 10).toFixed(2)}M`
            }};
    }
    
    return new Promise(resolve => {
        setTimeout(() => {
            let result;
            if (tool) {
                 result = {
                    status: 'success',
                    message: `${tool.name} completed successfully.`,
                    details: `[Mock Result for ${functionName}]`,
                    argsReceived: args
                };
            } else {
                 result = {
                    status: 'error',
                    message: `Tool ${functionName} not found.`
                };
            }
            resolve(result);
        }, 1500 + Math.random() * 1000); // Simulate network delay and execution time
    });
  }
}

export const geminiService = new GeminiService();