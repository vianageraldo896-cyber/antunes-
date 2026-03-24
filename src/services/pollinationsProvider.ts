// ─── Pollinations Image Provider ─────────────────────────────────────────────
// Uses Pollinations.ai free API endpoints (no API key required).
// Implements retry logic and fallback between two endpoints.

import type { ImageProvider, GenerateImageParams } from './imageProvider';

const TIMEOUT_MS = 30_000;
const MODEL_DEFAULT = 'flux'; // robust fallback; 'seedream' also works

/** Build primary endpoint URL */
function buildPrimaryUrl(params: GenerateImageParams, model: string): string {
    const encoded = encodeURIComponent(params.prompt);
    const base = `https://image.pollinations.ai/prompt/${encoded}`;
    const qs = new URLSearchParams({
        width: String(params.width),
        height: String(params.height),
        seed: String(params.seed),
        model,
        enhance: 'true',
        nologo: 'true',
        safe: 'true',
    });
    if (params.negativePrompt) {
        qs.set('negative', params.negativePrompt);
    }
    return `${base}?${qs.toString()}`;
}

/** Build secondary / fallback endpoint URL */
function buildFallbackUrl(params: GenerateImageParams, model: string): string {
    const encoded = encodeURIComponent(params.prompt);
    const base = `https://image.pollinations.ai/prompt/${encoded}`;
    const qs = new URLSearchParams({
        width: String(params.width),
        height: String(params.height),
        seed: String(params.seed + 1), // slightly different seed for variety
        model,
        enhance: 'true',
        nologo: 'true',
    });
    return `${base}?${qs.toString()}`;
}

/**
 * Fetch an image URL and verify it responds with an image Content-Type.
 * Returns the URL if valid, throws if not.
 */
async function verifyImageUrl(url: string): Promise<string> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
        const response = await fetch(url, {
            method: 'GET',
            signal: controller.signal,
        });

        clearTimeout(timer);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const contentType = response.headers.get('content-type') ?? '';
        if (!contentType.includes('image')) {
            throw new Error(`Unexpected content-type: ${contentType}`);
        }

        // Return the final (possibly redirected) URL
        return response.url || url;
    } catch (err) {
        clearTimeout(timer);
        throw err;
    }
}

/**
 * Attempt generation with retry (1 extra attempt) and endpoint fallback.
 */
async function generateWithRetry(params: GenerateImageParams): Promise<string> {
    const model = params.model || MODEL_DEFAULT;

    const primaryUrl = buildPrimaryUrl(params, model);
    const fallbackUrl = buildFallbackUrl(params, model);

    // Attempt 1: primary endpoint
    try {
        const verified = await verifyImageUrl(primaryUrl);
        return verified;
    } catch (firstErr) {
        console.warn('[pollinationsProvider] Primary endpoint failed, retrying fallback…', firstErr);
    }

    // Attempt 2: fallback endpoint (retry)
    try {
        const verified = await verifyImageUrl(fallbackUrl);
        return verified;
    } catch (secondErr) {
        console.error('[pollinationsProvider] Both endpoints failed.', secondErr);
        throw new Error('Falha ao gerar imagem. Verifique sua conexão e tente novamente.');
    }
}

export const pollinationsProvider: ImageProvider = {
    name: 'Pollinations.ai',

    async generate(params: GenerateImageParams): Promise<string> {
        return generateWithRetry(params);
    },
};
