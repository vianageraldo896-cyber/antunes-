// ─── SidebarControls Component ───────────────────────────────────────────────
// Full parameter panel for map generation settings.

import React from 'react';
import { cn } from '../utils/cn';
import type { MapSettings } from '../hooks/useMapGenerator';
import type { GridSettings } from '../hooks/useLocalSettings';
import { PromptComposer } from './PromptComposer';
import { PRESETS } from '../data/presets';

interface SidebarControlsProps {
    settings: MapSettings;
    onChange: (partial: Partial<MapSettings>) => void;
    grid: GridSettings;
    onGridChange: (partial: Partial<GridSettings>) => void;
    onGenerate: () => void;
    onPreset: (id: string) => void;
    isLoading: boolean;
    finalPromptPreview: string;
}

// Reusable Select
const Select = ({
    id, label, value, options, onChange, disabled,
}: {
    id: string; label: string; value: string;
    options: string[]; onChange: (v: string) => void; disabled?: boolean;
}) => (
    <div>
        <label htmlFor={id} className="sidebar-label">{label}</label>
        <select id={id} value={value} onChange={e => onChange(e.target.value)}
            disabled={disabled} className="select-field">
            {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
    </div>
);

// Toggle switch
const Toggle = ({ label, checked, onToggle }: { label: string; checked: boolean; onToggle: () => void }) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onToggle}
        className="flex items-center justify-between w-full group"
        aria-label={label}
    >
        <span className="text-xs text-text-secondary group-hover:text-text-primary transition-colors">{label}</span>
        <div className={cn('toggle-track', checked && 'on')}>
            <div className="toggle-thumb" />
        </div>
    </button>
);

// Checkbox
const Check = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) => (
    <label className="checkbox-wrap">
        <div className={cn('checkbox-box', checked && 'checked')}>
            {checked && (
                <svg width="10" height="10" fill="none" stroke="#a99ff9" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            )}
        </div>
        <input type="checkbox" className="sr-only" checked={checked}
            onChange={e => onChange(e.target.checked)} />
        <span className="checkbox-label">{label}</span>
    </label>
);

const ALL_EXTRAS = [
    'Rios', 'Montanhas', 'Estradas', 'Construções',
    'Florestas densas', 'Névoa', 'Ruínas', 'Iluminação mágica',
];

export const SidebarControls: React.FC<SidebarControlsProps> = ({
    settings, onChange, grid, onGridChange,
    onGenerate, onPreset, isLoading, finalPromptPreview,
}) => {
    const toggleExtra = (extra: string) => {
        const has = settings.extras.includes(extra);
        onChange({ extras: has ? settings.extras.filter(e => e !== extra) : [...settings.extras, extra] });
    };

    return (
        <div className="flex flex-col gap-3 p-4 overflow-y-auto h-full">
            {/* ── Presets ── */}
            <div>
                <span className="sidebar-label">Presets</span>
                <div className="space-y-2">
                    {PRESETS.map(p => (
                        <button key={p.id} onClick={() => onPreset(p.id)}
                            className="preset-card w-full" aria-label={`Carregar preset: ${p.label}`}>
                            <span className="text-base leading-none">{p.emoji}</span>
                            <span className="text-xs font-medium text-text-primary">{p.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Prompt ── */}
            <PromptComposer
                prompt={settings.userPrompt}
                negativePrompt={settings.negativePrompt}
                onPromptChange={v => onChange({ userPrompt: v })}
                onNegativeChange={v => onChange({ negativePrompt: v })}
                disabled={isLoading}
            />

            {/* ── Core params ── */}
            <div className="card space-y-3">
                <Select id="map-type" label="Tipo de Mapa" value={settings.mapType}
                    options={['Dungeon', 'Overworld', 'Cidade', 'Floresta', 'Ruínas', 'Caverna', 'Costa', 'Deserto']}
                    onChange={v => onChange({ mapType: v })} disabled={isLoading} />
                <Select id="biome" label="Bioma" value={settings.biome}
                    options={['Temperado', 'Árido', 'Tropical', 'Glacial', 'Pantanoso', 'Vulcânico']}
                    onChange={v => onChange({ biome: v })} disabled={isLoading} />
                <Select id="visual-style" label="Estilo Visual" value={settings.visualStyle}
                    options={['Top-down fantasy', 'Pixel art', 'Hand-drawn parchment', 'Isometric', 'Dark grim map']}
                    onChange={v => onChange({ visualStyle: v })} disabled={isLoading} />
                <Select id="map-size" label="Tamanho" value={settings.mapSize}
                    options={['Pequeno', 'Médio', 'Grande', 'Épico']}
                    onChange={v => onChange({ mapSize: v })} disabled={isLoading} />
                <Select id="density" label="Densidade de Elementos" value={settings.elementDensity}
                    options={['Baixa', 'Média', 'Alta']}
                    onChange={v => onChange({ elementDensity: v })} disabled={isLoading} />
            </div>

            {/* ── Output ── */}
            <div className="card space-y-3">
                <Select id="aspect" label="Proporção" value={settings.aspectRatio}
                    options={['1:1', '4:3', '16:9', '9:16', 'Custom']}
                    onChange={v => onChange({ aspectRatio: v })} disabled={isLoading} />

                {settings.aspectRatio === 'Custom' && (
                    <div className="flex gap-2 animate-fade-in">
                        <div className="flex-1">
                            <label htmlFor="cw" className="sidebar-label">Largura</label>
                            <input id="cw" type="number" className="text-field" min={256} max={1536}
                                value={settings.customWidth}
                                onChange={e => onChange({ customWidth: +e.target.value })} />
                        </div>
                        <div className="flex-1">
                            <label htmlFor="ch" className="sidebar-label">Altura</label>
                            <input id="ch" type="number" className="text-field" min={256} max={1536}
                                value={settings.customHeight}
                                onChange={e => onChange({ customHeight: +e.target.value })} />
                        </div>
                    </div>
                )}

                <Select id="quality" label="Qualidade" value={settings.quality}
                    options={['Rápida', 'Balanceada', 'Alta']}
                    onChange={v => onChange({ quality: v })} disabled={isLoading} />
            </div>

            {/* ── Seed ── */}
            <div className="card space-y-3">
                <Toggle label="Seed automática" checked={settings.autoSeed}
                    onToggle={() => onChange({ autoSeed: !settings.autoSeed })} />
                {!settings.autoSeed && (
                    <div className="animate-fade-in">
                        <label htmlFor="seed" className="sidebar-label">Seed manual</label>
                        <input id="seed" type="number" className="text-field" min={0} max={999999}
                            value={settings.seed} onChange={e => onChange({ seed: +e.target.value })} />
                    </div>
                )}
            </div>

            {/* ── Extras ── */}
            <div className="card">
                <span className="sidebar-label">Elementos extras</span>
                <div className="grid grid-cols-2 gap-2">
                    {ALL_EXTRAS.map(extra => (
                        <Check key={extra} label={extra}
                            checked={settings.extras.includes(extra)}
                            onChange={() => toggleExtra(extra)} />
                    ))}
                </div>
            </div>

            {/* ── Grid controls ── */}
            <div className="card space-y-3">
                <Toggle label="Mostrar grid" checked={grid.enabled}
                    onToggle={() => onGridChange({ enabled: !grid.enabled })} />
                {grid.enabled && (
                    <div className="space-y-3 animate-fade-in">
                        <Toggle label="Coordenadas" checked={grid.showCoords}
                            onToggle={() => onGridChange({ showCoords: !grid.showCoords })} />

                        <div>
                            <label className="sidebar-label">
                                Tamanho da célula — {grid.cellSize}px
                            </label>
                            <input type="range" min={32} max={128} step={8}
                                value={grid.cellSize}
                                onChange={e => onGridChange({ cellSize: +e.target.value })} />
                        </div>

                        <div>
                            <label className="sidebar-label">
                                Opacidade — {Math.round(grid.opacity * 100)}%
                            </label>
                            <input type="range" min={0.05} max={1} step={0.05}
                                value={grid.opacity}
                                onChange={e => onGridChange({ opacity: +e.target.value })} />
                        </div>

                        <div>
                            <label htmlFor="grid-color" className="sidebar-label">Cor do grid</label>
                            <div className="flex items-center gap-2">
                                <input id="grid-color" type="color" value={grid.color}
                                    onChange={e => onGridChange({ color: e.target.value })}
                                    className="w-8 h-8 rounded-lg cursor-pointer border border-border-subtle" />
                                <span className="text-xs text-text-muted font-mono">{grid.color}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ── Prompt preview ── */}
            {finalPromptPreview && (
                <div className="card">
                    <span className="sidebar-label">Prompt final (preview)</span>
                    <p className="text-[10px] text-text-muted font-mono leading-relaxed break-words">
                        {finalPromptPreview}
                    </p>
                </div>
            )}

            {/* ── Generate CTA ── */}
            <button
                onClick={onGenerate}
                disabled={isLoading}
                aria-label="Gerar mapa"
                className={cn(
                    'btn-primary w-full h-12 text-base mt-1',
                    isLoading && 'animate-pulse-glow'
                )}
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin-slow w-5 h-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Forjando mapa…
                    </>
                ) : (
                    <>
                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        Gerar Mapa
                    </>
                )}
            </button>

            {/* spacer */}
            <div className="h-4" />
        </div>
    );
};
