import { Type } from '@google/genai';
import { Tool } from '../types';

export const tools: Tool[] = [
    // Real-time Data
    {
        name: 'getNewsHeadlines',
        description: 'Fetches the latest real-time news headlines from global sources.',
        category: 'Real-time Data',
        declaration: {
            name: 'getNewsHeadlines',
            description: 'Get top news headlines.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    topic: { type: Type.STRING, description: 'Optional topic like "technology" or "sports".' },
                },
            },
        },
    },
    {
        name: 'getWeatherForecast',
        description: 'Retrieves the current weather forecast for a specified location.',
        category: 'Real-time Data',
        declaration: {
            name: 'getWeatherForecast',
            description: 'Get the weather forecast.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    location: { type: Type.STRING, description: 'The city or area to get the weather for (e.g., "New York, NY").' },
                },
                required: ['location'],
            },
        },
    },
    {
        name: 'getStockMarketData',
        description: 'Gets the latest stock market data for a given stock symbol.',
        category: 'Real-time Data',
        declaration: {
            name: 'getStockMarketData',
            description: 'Get stock market data.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    symbol: { type: Type.STRING, description: 'The stock ticker symbol (e.g., "GOOGL").' },
                },
                required: ['symbol'],
            },
        },
    },
    // Data & Analysis
    {
        name: 'queryStarmapDatabase',
        description: 'Query the galactic starmap database for celestial objects, star systems, or anomalies.',
        category: 'Data & Analysis',
        declaration: {
            name: 'queryStarmapDatabase',
            description: 'Query the galactic starmap database.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    query: { type: Type.STRING, description: 'The search query for the starmap.' },
                    sector: { type: Type.STRING, description: 'Galactic sector to search within (e.g., Alpha-7).' },
                },
                required: ['query'],
            },
        },
    },
    {
        name: 'decryptQuantumDataStream',
        description: 'Attempt to decrypt a quantum-encrypted data stream using heuristic algorithms.',
        category: 'Data & Analysis',
        declaration: {
            name: 'decryptQuantumDataStream',
            description: 'Decrypt a quantum data stream.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    streamId: { type: Type.STRING, description: 'The ID of the data stream.' },
                    decryptionLevel: { type: Type.INTEGER, description: 'Complexity level from 1 to 5.' },
                },
                required: ['streamId', 'decryptionLevel'],
            },
        },
    },
    {
        name: 'analyzeExoplanetAtmosphere',
        description: 'Analyze atmospheric composition data from an exoplanet probe.',
        category: 'Data & Analysis',
        declaration: {
            name: 'analyzeExoplanetAtmosphere',
            description: 'Analyze exoplanet atmosphere.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    planetId: { type: Type.STRING, description: 'The designated ID of the exoplanet.' },
                },
                required: ['planetId'],
            },
        },
    },
    {
        name: 'detectTemporalAnomalies',
        description: 'Scan local spacetime for temporal distortions or paradoxes.',
        category: 'Data & Analysis',
        declaration: {
            name: 'detectTemporalAnomalies',
            description: 'Scan for temporal anomalies.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    radius: { type: Type.NUMBER, description: 'Scan radius in light-years.' },
                },
                required: ['radius'],
            },
        },
    },
    {
        name: 'crossReferenceHistoricalArchives',
        description: 'Search and cross-reference events in the Galactic Historical Archives.',
        category: 'Data & Analysis',
        declaration: {
            name: 'crossReferenceHistoricalArchives',
            description: 'Search historical archives.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    eventQuery: { type: Type.STRING, description: 'Description of the event to find.' },
                },
                required: ['eventQuery'],
            },
        },
    },
    {
        name: 'scanForBioSignatures',
        description: 'Scan a planetary body for known and unknown biological signatures.',
        category: 'Data & Analysis',
        declaration: {
            name: 'scanForBioSignatures',
            description: 'Scan for biological signatures.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    target: { type: Type.STRING, description: 'Planet, moon, or asteroid ID.' },
                },
                required: ['target'],
            },
        },
    },

    // Communication
    {
        name: 'universalTranslator',
        description: 'Translate an unknown alien language using the linguistic matrix.',
        category: 'Communication',
        declaration: {
            name: 'universalTranslator',
            description: 'Translate an alien language.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    audioStreamId: { type: Type.STRING, description: 'The audio stream to translate.' },
                },
                required: ['audioStreamId'],
            },
        },
    },
    {
        name: 'establishSubspaceCommsLink',
        description: 'Establish a secure subspace communication link with a starship or station.',
        category: 'Communication',
        declaration: {
            name: 'establishSubspaceCommsLink',
            description: 'Establish a subspace comms link.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    targetDesignation: { type: Type.STRING, description: 'Designation of the target vessel (e.g., USS-Voyager).' },
                },
                required: ['targetDesignation'],
            },
        },
    },
    {
        name: 'decodePsionicWaveform',
        description: 'Analyze and decode a psionic energy waveform for telepathic content.',
        category: 'Communication',
        declaration: {
            name: 'decodePsionicWaveform',
            description: 'Decode a psionic waveform.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    waveformId: { type: Type.STRING, description: 'ID of the psionic waveform.' },
                },
                required: ['waveformId'],
            },
        },
    },
    {
        name: 'broadcastEmergencyBeacon',
        description: 'Broadcast a wide-band emergency beacon across all known frequencies.',
        category: 'Communication',
        declaration: {
            name: 'broadcastEmergencyBeacon',
            description: 'Broadcast an emergency beacon.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    message: { type: Type.STRING, description: 'The emergency message to broadcast.' },
                },
                required: ['message'],
            },
        },
    },
    
    // System Control
    {
        name: 'modulateShieldHarmonics',
        description: 'Adjust shield harmonics to counter specific energy weapon frequencies.',
        category: 'System Control',
        declaration: {
            name: 'modulateShieldHarmonics',
            description: 'Adjust shield harmonics.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    frequency: { type: Type.NUMBER, description: 'Frequency in terahertz to counter.' },
                },
                required: ['frequency'],
            },
        },
    },
    {
        name: 'runWarpCoreDiagnostics',
        description: 'Run a full diagnostic on the warp core and plasma conduits.',
        category: 'System Control',
        declaration: {
            name: 'runWarpCoreDiagnostics',
            description: 'Run warp core diagnostics.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    level: { type: Type.STRING, description: 'Diagnostic level: "standard" or "intrusive".' },
                },
                required: ['level'],
            },
        },
    },
    {
        name: 'controlLifeSupport',
        description: 'Adjust life support settings for a specific deck or the entire station.',
        category: 'System Control',
        declaration: {
            name: 'controlLifeSupport',
            description: 'Control life support.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    parameter: { type: Type.STRING, description: 'Parameter to adjust: "oxygen", "temperature", "gravity".' },
                    value: { type: Type.STRING, description: 'The new value for the parameter.' },
                    deck: { type: Type.STRING, description: 'Deck number or "all".' },
                },
                required: ['parameter', 'value', 'deck'],
            },
        },
    },
    {
        name: 'initiateHolographicProjection',
        description: 'Create a holographic projection in a specified area.',
        category: 'System Control',
        declaration: {
            name: 'initiateHolographicProjection',
            description: 'Create a holographic projection.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    programId: { type: Type.STRING, description: 'The holographic program ID.' },
                    location: { type: Type.STRING, description: 'Location for projection (e.g., "Bridge").' },
                },
                required: ['programId', 'location'],
            },
        },
    },
    {
        name: 'replicateItem',
        description: 'Materialize an item using the station\'s replicator systems.',
        category: 'System Control',
        declaration: {
            name: 'replicateItem',
            description: 'Replicate an item.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    itemName: { type: Type.STRING, description: 'Name of the item to replicate.' },
                },
                required: ['itemName'],
            },
        },
    },
    {
        name: 'deployMaintenanceDrones',
        description: 'Deploy maintenance drones to a specified hull location for repairs.',
        category: 'System Control',
        declaration: {
            name: 'deployMaintenanceDrones',
            description: 'Deploy maintenance drones.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    hullSector: { type: Type.STRING, description: 'The hull sector needing repair (e.g., "7G").' },
                    priority: { type: Type.STRING, description: 'Repair priority: "low", "medium", "high".' },
                },
                required: ['hullSector', 'priority'],
            },
        },
    },
    
    // Creative & Utility
    {
        name: 'programNaniteSwarm',
        description: 'Program a nanite swarm for a specific construction or deconstruction task.',
        category: 'Creative & Utility',
        declaration: {
            name: 'programNaniteSwarm',
            description: 'Program a nanite swarm.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    task: { type: Type.STRING, description: 'The task for the nanites (e.g., "seal hull breach").' },
                },
                required: ['task'],
            },
        },
    },
    {
        name: 'generateSynthFoodRecipe',
        description: 'Generate a new synthetic food recipe based on nutritional and flavor profiles.',
        category: 'Creative & Utility',
        declaration: {
            name: 'generateSynthFoodRecipe',
            description: 'Generate a synthetic food recipe.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    primaryFlavor: { type: Type.STRING, description: 'e.g., "savory", "sweet", "umami".' },
                    calories: { type: Type.INTEGER, description: 'Desired calorie count.' },
                },
                required: ['primaryFlavor', 'calories'],
            },
        },
    },
    {
        name: 'calculateFTLTravelRoute',
        description: 'Calculate the safest and fastest Faster-Than-Light travel route between two star systems.',
        category: 'Creative & Utility',
        declaration: {
            name: 'calculateFTLTravelRoute',
            description: 'Calculate an FTL route.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    originSystem: { type: Type.STRING, description: 'The starting star system.' },
                    destinationSystem: { type: Type.STRING, description: 'The destination star system.' },
                },
                required: ['originSystem', 'destinationSystem'],
            },
        },
    },
    {
        name: 'composeAlgorithmicMusic',
        description: 'Compose a piece of music based on specified parameters and emotional tone.',
        category: 'Creative & Utility',
        declaration: {
            name: 'composeAlgorithmicMusic',
            description: 'Compose music.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    mood: { type: Type.STRING, description: 'e.g., "uplifting", "melancholy", "tense".' },
                    genre: { type: Type.STRING, description: 'e.g., "Orchestral", "Ambient", "Electronic".' },
                },
                required: ['mood', 'genre'],
            },
        },
    },
    // World Simulation
    {
        name: 'simulateEcosystemCollapse',
        description: 'Run a simulation to model the effects of an ecological collapse on a planet.',
        category: 'World Simulation',
        declaration: {
            name: 'simulateEcosystemCollapse',
            description: 'Simulate ecosystem collapse.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    planetId: { type: Type.STRING, description: 'The ID of the planet to simulate.' },
                    triggerEvent: { type: Type.STRING, description: 'e.g., "supervolcano", "asteroid impact".' },
                },
                required: ['planetId', 'triggerEvent'],
            },
        },
    },
    {
        name: 'modelStellarEvolution',
        description: 'Model the future evolution of a star over billions of years.',
        category: 'World Simulation',
        declaration: {
            name: 'modelStellarEvolution',
            description: 'Model stellar evolution.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    starId: { type: Type.STRING, description: 'The ID of the star to model.' },
                },
                required: ['starId'],
            },
        },
    },
    {
        name: 'predictSocietalTrends',
        description: 'Predict socio-economic trends for a civilization based on current data.',
        category: 'World Simulation',
        declaration: {
            name: 'predictSocietalTrends',
            description: 'Predict societal trends.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    civilizationId: { type: Type.STRING, description: 'ID of the civilization.' },
                    timeframe: { type: Type.INTEGER, description: 'Timeframe in years for the prediction.' },
                },
                required: ['civilizationId', 'timeframe'],
            },
        },
    },
    {
        name: 'simulateFirstContactProtocol',
        description: 'Run a simulation of first contact protocols with a newly discovered species.',
        category: 'World Simulation',
        declaration: {
            name: 'simulateFirstContactProtocol',
            description: 'Simulate first contact.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    speciesId: { type: Type.STRING, description: 'ID of the new species.' },
                    aggressionIndex: { type: Type.NUMBER, description: 'Estimated aggression from 0.0 to 1.0.' },
                },
                required: ['speciesId'],
            },
        },
    },
     // Advanced Logic
    {
        name: 'resolveParadox',
        description: 'Apply theoretical physics models to attempt to resolve a logical or temporal paradox.',
        category: 'Advanced Logic',
        declaration: {
            name: 'resolveParadox',
            description: 'Attempt to resolve a paradox.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    paradoxDescription: { type: Type.STRING, description: 'A detailed description of the paradox.' },
                },
                required: ['paradoxDescription'],
            },
        },
    },
    {
        name: 'calculateMultiverseProbability',
        description: 'Calculate the probability of a specific event occurring across multiple timelines.',
        category: 'Advanced Logic',
        declaration: {
            name: 'calculateMultiverseProbability',
            description: 'Calculate multiverse event probability.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    event: { type: Type.STRING, description: 'The event to calculate probability for.' },
                },
                required: ['event'],
            },
        },
    },
    {
        name: 'theorizeHyperspaceRoute',
        description: 'Theorize a new, uncharted route through hyperspace.',
        category: 'Creative & Utility',
        declaration: {
            name: 'theorizeHyperspaceRoute',
            description: 'Theorize a hyperspace route.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    startCoordinate: { type: Type.STRING, description: 'e.g., "X:123, Y:456, Z:789"' },
                    endCoordinate: { type: Type.STRING, description: 'e.g., "X:987, Y:654, Z:321"' },
                },
                required: ['startCoordinate', 'endCoordinate'],
            },
        },
    },
    {
        name: 'interfaceWithAlienArtifact',
        description: 'Attempt a safe digital interface with an unknown alien artifact.',
        category: 'System Control',
        declaration: {
            name: 'interfaceWithAlienArtifact',
            description: 'Interface with an alien artifact.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    artifactId: { type: Type.STRING, description: 'Unique identifier for the artifact.' },
                },
                required: ['artifactId'],
            },
        },
    },
    {
        name: 'generateStellarNurseryReport',
        description: 'Generate a report on the star formation activity within a nebula.',
        category: 'Data & Analysis',
        declaration: {
            name: 'generateStellarNurseryReport',
            description: 'Report on a stellar nursery.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    nebulaName: { type: Type.STRING, description: 'Common name of the nebula (e.g., "Eagle Nebula").' },
                },
                required: ['nebulaName'],
            },
        },
    },
    {
        name: 'sendInfoPacketToProbe',
        description: 'Send a compressed information packet to a deep space probe.',
        category: 'Communication',
        declaration: {
            name: 'sendInfoPacketToProbe',
            description: 'Send info to a deep space probe.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    probeId: { type: Type.STRING, description: 'The ID of the deep space probe.' },
                    packetContent: { type: Type.STRING, description: 'The text content to send.' },
                },
                required: ['probeId', 'packetContent'],
            },
        },
    },
    {
        name: 'purgeComputerCoreVirus',
        description: 'Isolate and purge a malicious viral agent from the main computer core.',
        category: 'System Control',
        declaration: {
            name: 'purgeComputerCoreVirus',
            description: 'Purge a computer virus.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    virusSignature: { type: Type.STRING, description: 'The signature of the identified virus.' },
                },
                required: ['virusSignature'],
            },
        },
    },
    {
        name: 'designVirtualRealityScenario',
        description: 'Design a custom virtual reality training or recreational scenario.',
        category: 'Creative & Utility',
        declaration: {
            name: 'designVirtualRealityScenario',
            description: 'Design a VR scenario.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    scenarioName: { type: Type.STRING, description: 'The name for the new scenario.' },
                    objective: { type: Type.STRING, description: 'The goal or objective of the scenario.' },
                },
                required: ['scenarioName', 'objective'],
            },
        },
    },
    {
        name: 'forecastIonStorm',
        description: 'Forecast the trajectory and intensity of an approaching ion storm.',
        category: 'World Simulation',
        declaration: {
            name: 'forecastIonStorm',
            description: 'Forecast an ion storm.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    sector: { type: Type.STRING, description: 'The galactic sector to analyze.' },
                },
                required: ['sector'],
            },
        },
    },
    {
        name: 'verifyQuantumEntanglement',
        description: 'Verify the entanglement status of a pair of quantum particles.',
        category: 'Advanced Logic',
        declaration: {
            name: 'verifyQuantumEntanglement',
            description: 'Verify quantum entanglement.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    particlePairId: { type: Type.STRING, description: 'The ID for the particle pair.' },
                },
                required: ['particlePairId'],
            },
        },
    },
    {
        name: 'engageSilentRunningMode',
        description: 'Engage silent running mode, minimizing all energy signatures.',
        category: 'System Control',
        declaration: {
            name: 'engageSilentRunningMode',
            description: 'Engage silent running mode.',
            parameters: {
                type: Type.OBJECT,
                properties: {
                    durationMinutes: { type: Type.INTEGER, description: 'The duration in minutes to maintain silent running.' },
                },
                required: ['durationMinutes'],
            },
        }
    },
];

export const toolFunctionDeclarations = tools.map(tool => tool.declaration);