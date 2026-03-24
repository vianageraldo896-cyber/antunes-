// ─── PromptComposer Component ─────────────────────────────────────────────────
// Free-text prompt and negative prompt fields with character count.

import React from 'react';
import { cn } from '../utils/cn';

interface PromptComposerProps {
    prompt: string;
    negativePrompt: string;
    onPromptChange: (v: string) => void;
    onNegativeChange: (v: string) => void;
    disabled?: boolean;
}

export const PromptComposer: React.FC<PromptComposerProps> = ({
    prompt,
    negativePrompt,
    onPromptChange,
    onNegativeChange,
    disabled,
}) => {
    const [showNeg, setShowNeg] = React.useState(false);

    return (
        <div className="card space-y-3">
            {/* Main prompt */}
            <div>
                <label htmlFor="prompt" className="sidebar-label">
                    Descreva seu mapa
                </label>
                <textarea
                    id="prompt"
                    className="text-field min-h-[90px] font-sans leading-relaxed"
                    placeholder="Ex: floresta antiga com templo esquecido, névoa densa, ruínas de civilização élfica…"
                    value={prompt}
                    onChange={e => onPromptChange(e.target.value)}
                    disabled={disabled}
                    maxLength={500}
                    aria-label="Prompt do mapa"
                />
                <div className="flex justify-end mt-1">
                    <span className={cn(
                        'text-[10px] font-mono',
                        prompt.length > 450 ? 'text-yellow-500' : 'text-text-muted'
                    )}>
                        {prompt.length}/500
                    </span>
                </div>
            </div>

            {/* Negative prompt toggle */}
            <div>
                <button
                    type="button"
                    onClick={() => setShowNeg(s => !s)}
                    className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
                    aria-expanded={showNeg}
                >
                    <svg
                        width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2"
                        viewBox="0 0 24 24"
                        className={cn('transition-transform', showNeg ? 'rotate-90' : '')}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                    </svg>
                    Prompt negativo (opcional)
                </button>

                {showNeg && (
                    <div className="mt-2 animate-fade-in">
                        <textarea
                            id="negative-prompt"
                            className="text-field min-h-[60px]"
                            placeholder="Ex: texto, marcas d'água, personagens, baixa qualidade…"
                            value={negativePrompt}
                            onChange={e => onNegativeChange(e.target.value)}
                            disabled={disabled}
                            maxLength={300}
                            aria-label="Prompt negativo"
                        />
                    </div>
                )}
            </div>
        </div>
    );
};
