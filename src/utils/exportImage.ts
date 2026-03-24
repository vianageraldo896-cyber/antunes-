// ─── Image Export Utility ─────────────────────────────────────────────────────
// Handles PNG download with or without grid overlay via canvas

/**
 * Download an image URL directly (no grid).
 * Uses fetch + blob to avoid CORS issues when possible.
 */
export async function downloadImagePlain(imageUrl: string, filename: string): Promise<void> {
    try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        triggerDownload(URL.createObjectURL(blob), filename);
    } catch {
        // Fallback: open in new tab if fetch fails (cross-origin)
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = filename;
        link.target = '_blank';
        link.click();
    }
}

/**
 * Download the composite image with grid overlay rendered via Canvas.
 * @param imageUrl - The generated map image URL
 * @param gridCanvas - The HTMLCanvasElement containing the grid overlay
 * @param filename - Target filename
 */
export async function downloadImageWithGrid(
    imageUrl: string,
    gridCanvas: HTMLCanvasElement,
    filename: string
): Promise<void> {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = imageUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || gridCanvas.width;
    canvas.height = img.naturalHeight || gridCanvas.height;

    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas context unavailable');

    // Draw base map image
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Draw grid overlay scaled to match
    ctx.drawImage(gridCanvas, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(blob => {
        if (blob) triggerDownload(URL.createObjectURL(blob), filename);
    }, 'image/png');
}

/** Generate a timestamped filename for the export */
export function generateFilename(suffix = ''): string {
    const ts = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    return `rpg-map-${ts}${suffix}.png`;
}

function triggerDownload(url: string, filename: string): void {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
}
