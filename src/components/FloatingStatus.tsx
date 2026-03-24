// ─── FloatingStatus Component ─────────────────────────────────────────────────
// Toast-style floating status bar for generation feedback.

import React, { useEffect, useState } from 'react';
import { cn } from '../utils/cn';
import type { GenerationStatus } from '../hooks/useMapGenerator';

interface FloatingStatusProps {
    status: GenerationStatus;
    errorMessage: string | null;
    onRetry?: () => void;
    onDismiss?: () => void;
}

export const FloatingStatus: React.FC<FloatingStatusProps> = ({
    status,
    errorMessage,
    onRetry,
    onDismiss,
}) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (status === 'loading' || status === 'error') {
            setVisible(true);
        } else if (status === 'success') {
            setVisible(true);
            const t = setTimeout(() => setVisible(false), 2500);
            return () => clearTimeout(t);
        } else {
            setVisible(false);
        }
    }, [status]);

    if (!visible) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className={cn(
                'fixed bottom-6 left-1/2 -translate-x-1/2 z-50',
                'flex items-center gap-3 px-4 py-3 rounded-2xl',
                'border shadow-card backdrop-blur-sm animate-fade-up',
                status === 'error'
                    ? 'bg-red-950/90 border-red-800/60 text-red-200'
                    : status === 'success'
                        ? 'bg-emerald-950/90 border-emerald-700/60 text-emerald-200'
                        : 'bg-bg-elevated/90 border-border-default text-text-primary'
            )}
        >
            {/* Icon */}
            {status === 'loading' && (
                <svg className="animate-spin-slow w-4 h-4 text-accent-violet" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
            )}
            {status === 'success' && (
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            )}
            {status === 'error' && (
                <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
            )}

            {/* Message */}
            <span className="text-sm font-medium whitespace-nowrap">
                {status === 'loading' && 'Forjando mapa…'}
                {status === 'success' && 'Mapa gerado com sucesso!'}
                {status === 'error' && (errorMessage || 'Erro ao gerar mapa.')}
            </span>

            {/* Actions */}
            {status === 'error' && onRetry && (
                <button
                    onClick={onRetry}
                    className="text-xs font-semibold text-red-300 hover:text-white underline underline-offset-2 ml-1"
                    aria-label="Tentar novamente"
                >
                    Tentar novamente
                </button>
            )}

            {status !== 'loading' && (
                <button
                    onClick={() => { setVisible(false); onDismiss?.(); }}
                    aria-label="Fechar"
                    className="ml-1 text-text-muted hover:text-text-secondary"
                >
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            )}
        </div>
    );
};
