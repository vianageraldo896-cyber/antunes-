// ─── Prompt Builder Utility ───────────────────────────────────────────────────
// Composes a rich, RPG-specific prompt from all UI parameters

export interface PromptParams {
    userPrompt: string;
    negativePrompt?: string;
    mapType: string;
    biome: string;
    visualStyle: string;
    mapSize: string;
    elementDensity: string;
    extras: string[];
}

const MAP_TYPE_KEYWORDS: Record<string, string> = {
    Dungeon: 'underground dungeon, dark corridors, chambers, traps, monster lairs',
    Overworld: 'vast overworld map, varied terrain, kingdoms, roads connecting regions',
    Cidade: 'detailed city map, districts, streets, plazas, buildings, market area',
    Floresta: 'dense enchanted forest, ancient trees, clearings, hidden paths',
    Ruínas: 'ancient ruins, crumbling structures, overgrown stonework, mysteries',
    Caverna: 'vast cave system, stalactites, underground lakes, hidden passages',
    Costa: 'coastal region, cliffs, beaches, harbors, islands offshore',
    Deserto: 'vast desert, dunes, oasis, ancient sandstone ruins, harsh terrain',
};

const BIOME_KEYWORDS: Record<string, string> = {
    Temperado: 'temperate climate, green hills, oak forests, seasonal feel',
    Árido: 'arid dry landscape, sparse vegetation, cracked earth, dust',
    Tropical: 'tropical lush vegetation, vivid colors, rainforest, humidity',
    Glacial: 'glacial frozen tundra, ice sheets, snow-covered peaks, permafrost',
    Pantanoso: 'swampy marshland, murky water, twisted trees, fog',
    Vulcânico: 'volcanic landscape, lava flows, obsidian formations, ash clouds',
};

const STYLE_KEYWORDS: Record<string, string> = {
    'Top-down fantasy': 'top-down view, fantasy cartography, vibrant painterly style, clear terrain zones',
    'Pixel art': 'pixel art style, 16-bit aesthetic, chunky tiles, retro game map',
    'Hand-drawn parchment': 'hand-drawn ink illustration, parchment texture, aged paper, old cartography style',
    Isometric: 'isometric projection, 3D perspective tile map, detailed buildings and terrain',
    'Dark grim map': 'dark gritty atmosphere, muted desaturated tones, ominous shadows, grim aesthetic',
};

const SIZE_KEYWORDS: Record<string, string> = {
    Pequeno: 'small compact area, intimate scale, high detail',
    Médio: 'medium sized region, balanced detail and scope',
    Grande: 'large sprawling region, many distinct zones',
    Épico: 'epic continental scale, vast regions, legendary scope',
};

const DENSITY_KEYWORDS: Record<string, string> = {
    Baixa: 'sparse elements, open spaces, minimal clutter',
    Média: 'moderate element density, balanced composition',
    Alta: 'rich element density, many points of interest, packed with detail',
};

const EXTRAS_KEYWORDS: Record<string, string> = {
    'Rios': 'winding rivers, streams, water bodies',
    'Montanhas': 'dramatic mountain ranges, rocky peaks, snowcaps',
    'Estradas': 'dirt roads connecting settlements, cobblestone paths',
    'Construções': 'villages, towers, castles, structures',
    'Florestas densas': 'dense ancient forest clusters',
    'Névoa': 'atmospheric mist, fog rolling over terrain',
    'Ruínas': 'scattered ancient ruins, broken pillars',
    'Iluminação mágica': 'magical glowing elements, arcane lights, mystical aura',
};

/**
 * Builds a fully composed RPG map generation prompt from UI parameters.
 * The result is optimized for Pollinations image generation.
 */
export function buildPrompt(params: PromptParams): string {
    const parts: string[] = [];

    // Style first — sets the visual frame for the model
    const styleKw = STYLE_KEYWORDS[params.visualStyle] || 'top-down fantasy RPG map';
    parts.push(styleKw);

    // Map type
    const typeKw = MAP_TYPE_KEYWORDS[params.mapType] || params.mapType;
    parts.push(typeKw);

    // Biome
    const biomeKw = BIOME_KEYWORDS[params.biome] || params.biome;
    parts.push(biomeKw);

    // Size
    const sizeKw = SIZE_KEYWORDS[params.mapSize] || params.mapSize;
    parts.push(sizeKw);

    // Density
    const densityKw = DENSITY_KEYWORDS[params.elementDensity] || params.elementDensity;
    parts.push(densityKw);

    // User's free prompt (highest semantic weight)
    if (params.userPrompt.trim()) {
        parts.push(params.userPrompt.trim());
    }

    // Extras / checkboxes
    const extraKws = params.extras
        .map(e => EXTRAS_KEYWORDS[e])
        .filter(Boolean);
    if (extraKws.length > 0) {
        parts.push(...extraKws);
    }

    // Quality & cartographic standards
    parts.push(
        'highly readable terrain zones, clear area separation',
        'clean composition, no text labels',
        'suitable for tabletop RPG session, detailed but uncluttered',
        'professional concept art, atmospheric, cinematic lighting',
        'bird\'s-eye view, orthographic map perspective',
    );

    return parts.join(', ');
}

/**
 * Builds an optimized negative prompt for RPG map generation.
 */
export function buildNegativePrompt(userNegative?: string): string {
    const base = [
        'photorealistic, photo, 3D render, blurry, watermark, signature, text overlay',
        'UI elements, interface, frame, border decoration, heavy vignette',
        'portrait, character, person, face, anime, cartoon characters',
        'low quality, bad anatomy, jpeg artifacts',
    ];
    if (userNegative?.trim()) {
        base.push(userNegative.trim());
    }
    return base.join(', ');
}
