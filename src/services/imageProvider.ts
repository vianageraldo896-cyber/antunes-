// ─── Image Provider Interface ─────────────────────────────────────────────────
// Adapter pattern for swapping image generation backends.
//
// Current active provider: pollinationsProvider
// TODO: substituir provider atual pelo endpoint do Nano Banana
//       (uncomment nanoBananaProvider import and switch the export below)

import { pollinationsProvider } from './pollinationsProvider';
// import { nanoBananaProvider } from './nanoBananaProvider';

export interface GenerateImageParams {
    prompt: string;
    negativePrompt?: string;
    width: number;
    height: number;
    seed: number;
    model?: string;
}

export interface ImageProvider {
    /** Human-readable name for UI display */
    name: string;
    /** Generate an image and return the final image URL */
    generate(params: GenerateImageParams): Promise<string>;
}

// ─── Active Provider ──────────────────────────────────────────────────────────
// Switch the export here to change providers globally.
// When Nano Banana is ready: export const imageProvider = nanoBananaProvider;
export const imageProvider: ImageProvider = pollinationsProvider;
