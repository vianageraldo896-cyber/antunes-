// ─── Preset Map Prompts ──────────────────────────────────────────────────────
// Three starter presets shown on the empty viewport

export interface MapPreset {
    id: string;
    label: string;
    emoji: string;
    prompt: string;
    mapType: string;
    biome: string;
    visualStyle: string;
    extras: string[];
}

export const PRESETS: MapPreset[] = [
    {
        id: 'ruined-fortress',
        label: 'Fortaleza em ruínas na floresta',
        emoji: '🏰',
        prompt: 'ancient ruined fortress overgrown with dense forest, crumbling stone walls, mossy towers, hidden passages, overgrown courtyard',
        mapType: 'Ruínas',
        biome: 'Temperado',
        visualStyle: 'Top-down fantasy',
        extras: ['Florestas densas', 'Ruínas', 'Névoa'],
    },
    {
        id: 'coastal-village',
        label: 'Vila costeira com porto e falésias',
        emoji: '⚓',
        prompt: 'coastal fishing village with sandy harbor, tall sea cliffs, wooden docks, lighthouse, market square, hidden coves',
        mapType: 'Cidade',
        biome: 'Temperado',
        visualStyle: 'Hand-drawn parchment',
        extras: ['Construções', 'Estradas', 'Rios'],
    },
    {
        id: 'volcanic-dungeon',
        label: 'Dungeon vulcânica com pontes e lava',
        emoji: '🌋',
        prompt: 'underground volcanic dungeon with rivers of lava, obsidian bridges, glowing crystals, fire traps, ancient demon shrine, molten chambers',
        mapType: 'Dungeon',
        biome: 'Vulcânico',
        visualStyle: 'Dark grim map',
        extras: ['Iluminação mágica', 'Ruínas', 'Névoa'],
    },
];
