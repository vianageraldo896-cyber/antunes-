// ─── useMapGenerator Hook ─────────────────────────────────────────────────────
// Central state machine for map generation: validates, builds prompt, calls
// the provider, and tracks loading/error/success states.

import { useState, useCallback, useRef } from 'react';
import { imageProvider } from '../services/imageProvider';
import { buildPrompt, buildNegativePrompt } from '../utils/promptBuilder';

export interface MapSettings {
    userPrompt: string;
    negativePrompt: string;
    mapType: string;
    biome: string;
    visualStyle: string;
    mapSize: string;
    elementDensity: string;
    aspectRatio: string;
    customWidth: number;
    customHeight: number;
    seed: number;
    autoSeed: boolean;
    quality: string;
    extras: string[];
    model: string;
}

export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error';

export interface MapGeneratorState {
    imageUrl: string | null;
    finalPrompt: string;
    currentSeed: number;
    status: GenerationStatus;
    errorMessage: string | null;
}

// Resolution map for aspect ratios
const RESOLUTION_MAP: Record<string, { width: number; height: number }> = {
    '1:1': { width: 1024, height: 1024 },
    '4:3': { width: 1152, height: 864 },
    '16:9': { width: 1280, height: 720 },
    '9:16': { width: 720, height: 1280 },
};

function getResolution(settings: MapSettings): { width: number; height: number } {
    if (settings.aspectRatio === 'Custom') {
        return {
            width: Math.min(Math.max(settings.customWidth, 256), 1536),
            height: Math.min(Math.max(settings.customHeight, 256), 1536),
        };
    }
    return RESOLUTION_MAP[settings.aspectRatio] || RESOLUTION_MAP['1:1'];
}

function pickSeed(settings: MapSettings): number {
    if (settings.autoSeed) {
        return Math.floor(Math.random() * 999999);
    }
    return settings.seed;
}

export function useMapGenerator() {
    const [state, setState] = useState<MapGeneratorState>({
        imageUrl: null,
        finalPrompt: '',
        currentSeed: 0,
        status: 'idle',
        errorMessage: null,
    });

    const abortRef = useRef(false);

    const generate = useCallback(async (settings: MapSettings) => {
        if (!settings.userPrompt.trim() && settings.extras.length === 0) {
            setState(s => ({
                ...s,
                status: 'error',
                errorMessage: 'Descreva seu mapa antes de gerar.',
            }));
            return;
        }

        abortRef.current = false;

        const seed = pickSeed(settings);
        const finalPrompt = buildPrompt({
            userPrompt: settings.userPrompt,
            negativePrompt: settings.negativePrompt,
            mapType: settings.mapType,
            biome: settings.biome,
            visualStyle: settings.visualStyle,
            mapSize: settings.mapSize,
            elementDensity: settings.elementDensity,
            extras: settings.extras,
        });
        const negativePrompt = buildNegativePrompt(settings.negativePrompt);
        const { width, height } = getResolution(settings);

        setState(s => ({
            ...s,
            status: 'loading',
            errorMessage: null,
            finalPrompt,
            currentSeed: seed,
        }));

        try {
            const url = await imageProvider.generate({
                prompt: finalPrompt,
                negativePrompt,
                width,
                height,
                seed,
                model: settings.model,
            });

            if (abortRef.current) return;

            setState(s => ({
                ...s,
                status: 'success',
                imageUrl: url,
            }));
        } catch (err) {
            if (abortRef.current) return;
            const message = err instanceof Error ? err.message : 'Erro desconhecido ao gerar imagem.';
            setState(s => ({ ...s, status: 'error', errorMessage: message }));
        }
    }, []);

    const generateVariation = useCallback(
        (settings: MapSettings) => {
            const newSettings = { ...settings, autoSeed: true };
            generate(newSettings);
        },
        [generate]
    );

    const resetError = useCallback(() => {
        setState(s => ({ ...s, status: 'idle', errorMessage: null }));
    }, []);

    const cancel = useCallback(() => {
        abortRef.current = true;
        setState(s => ({ ...s, status: 'idle' }));
    }, []);

    return { state, generate, generateVariation, resetError, cancel };
}
