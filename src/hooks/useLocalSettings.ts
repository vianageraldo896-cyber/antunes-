// ─── useLocalSettings Hook ────────────────────────────────────────────────────
// Persists user preferences to localStorage so settings survive page reload.

import { useState, useEffect, useCallback } from 'react';
import type { MapSettings } from './useMapGenerator';

const STORAGE_KEY = 'rpg-map-forge-settings';

export const DEFAULT_SETTINGS: MapSettings = {
    userPrompt: '',
    negativePrompt: '',
    mapType: 'Dungeon',
    biome: 'Temperado',
    visualStyle: 'Top-down fantasy',
    mapSize: 'Médio',
    elementDensity: 'Média',
    aspectRatio: '1:1',
    customWidth: 1024,
    customHeight: 1024,
    seed: 42,
    autoSeed: true,
    quality: 'Balanceada',
    extras: [],
    model: 'flux',
};

// Grid preferences stored separately so they don't interfere with generation params
export interface GridSettings {
    enabled: boolean;
    cellSize: number;
    opacity: number;
    showCoords: boolean;
    color: string;
}

export const DEFAULT_GRID: GridSettings = {
    enabled: true,
    cellSize: 64,
    opacity: 0.35,
    showCoords: true,
    color: '#7c6ff7',
};

const GRID_STORAGE_KEY = 'rpg-map-forge-grid';

function loadFromStorage<T>(key: string, defaults: T): T {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return defaults;
        return { ...defaults, ...JSON.parse(raw) } as T;
    } catch {
        return defaults;
    }
}

function saveToStorage<T>(key: string, value: T): void {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Storage may be unavailable in some environments — silently fail
    }
}

export function useLocalSettings() {
    const [settings, setSettingsRaw] = useState<MapSettings>(() =>
        loadFromStorage(STORAGE_KEY, DEFAULT_SETTINGS)
    );

    const [grid, setGridRaw] = useState<GridSettings>(() =>
        loadFromStorage(GRID_STORAGE_KEY, DEFAULT_GRID)
    );

    const setSettings = useCallback((updater: Partial<MapSettings> | ((s: MapSettings) => MapSettings)) => {
        setSettingsRaw(prev => {
            const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
            saveToStorage(STORAGE_KEY, next);
            return next;
        });
    }, []);

    const setGrid = useCallback((updater: Partial<GridSettings> | ((s: GridSettings) => GridSettings)) => {
        setGridRaw(prev => {
            const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
            saveToStorage(GRID_STORAGE_KEY, next);
            return next;
        });
    }, []);

    // Sync to storage whenever settings change externally
    useEffect(() => {
        saveToStorage(STORAGE_KEY, settings);
    }, [settings]);

    useEffect(() => {
        saveToStorage(GRID_STORAGE_KEY, grid);
    }, [grid]);

    return { settings, setSettings, grid, setGrid };
}
