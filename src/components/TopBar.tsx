// ─── TopBar Component ─────────────────────────────────────────────────────────
// App branding, API status indicator, and export/actions shortcuts.

import React from 'react';
import { cn } from '../utils/cn';
import type { GenerationStatus } from '../hooks/useMapGenerator';

interface TopBarProps {
    status: GenerationStatus;
    providerName: string;
    hasImage: boolean;
    onExport: () => void;
    onSidebarToggle: () => void;
    sidebarOpen: boolean;
}

const statusConfig = {
    idle: { label: 'Pronto', dot: 'online' },
    loading: { label: 'Gerando…', dot: 'loading' },
    success: { label: 'Concluído', dot: 'online' },
    error: { label: 'Erro', dot: 'error' },
} as const;

export const TopBar: React.FC<TopBarProps> = ({
    status,
    providerName,
    hasImage,
    onExport,
    onSidebarToggle,
    sidebarOpen,
}) => {
    const cfg = statusConfig[status];

    return (
        <header className="h-14 flex items-center px-4 gap-4 border-b border-border-subtle bg-bg-secondary/80 backdrop-blur-sm z-30 flex-shrink-0">
            {/* Sidebar toggle (mobile) */}
            <button
                onClick={onSidebarToggle}
                aria-label={sidebarOpen ? 'Fechar menu' : 'Abrir menu'}
                className="btn-icon lg:hidden"
            >
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    {sidebarOpen
                        ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    }
                </svg>
            </button>

            {/* Brand */}
            <div className="flex items-center gap-2.5 flex-1">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-purple to-accent-violet flex items-center justify-center shadow-glow-sm">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <div>
                    <h1 className="text-sm font-semibold text-text-primary leading-none">RPG Map Forge</h1>
                    <p className="text-[10px] text-text-muted leading-none mt-0.5 hidden sm:block">Gerador Visual de Mapas</p>
                </div>
            </div>

            {/* API Status */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-elevated border border-border-subtle">
                <span className={cn('status-dot', cfg.dot)} />
                <span className="text-xs text-text-secondary font-medium">{cfg.label}</span>
                <span className="text-xs text-text-muted">·</span>
                <span className="text-xs text-text-muted">{providerName}</span>
            </div>

            {/* Export shortcut */}
            {hasImage && (
                <button
                    onClick={onExport}
                    aria-label="Exportar mapa"
                    className="btn-secondary text-xs py-1.5 px-3 animate-fade-in"
                >
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span className="hidden sm:inline">Exportar</span>
                </button>
            )}
        </header>
    );
};
