// ─── Nano Banana Provider (STUB) ──────────────────────────────────────────────
// This file is a placeholder for future integration with the Nano Banana API.
// To activate: update imageProvider.ts to import and use nanoBananaProvider.
//
// TODO: substituir provider atual pelo endpoint do Nano Banana
//       1. Obter a URL base do endpoint do Nano Banana
//       2. Adicionar autenticação/headers necessários
//       3. Mapear os parâmetros de GenerateImageParams para o schema da API
//       4. Substituir a exportação em imageProvider.ts

import type { ImageProvider, GenerateImageParams } from './imageProvider';

const NANO_BANANA_BASE_URL = 'https://YOUR_NANO_BANANA_ENDPOINT_HERE'; // <-- preencha aqui

export const nanoBananaProvider: ImageProvider = {
    name: 'Nano Banana',

    async generate(params: GenerateImageParams): Promise<string> {
        // TODO: implementar chamada real ao endpoint do Nano Banana
        // Exemplo de estrutura esperada:
        //
        // const response = await fetch(`${NANO_BANANA_BASE_URL}/generate`, {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     'Authorization': `Bearer ${import.meta.env.VITE_NANO_BANANA_API_KEY}`,
        //   },
        //   body: JSON.stringify({
        //     prompt: params.prompt,
        //     negative_prompt: params.negativePrompt,
        //     width: params.width,
        //     height: params.height,
        //     seed: params.seed,
        //     model: params.model,
        //   }),
        // });
        //
        // const data = await response.json();
        // return data.image_url; // ajuste ao campo correto da resposta

        throw new Error(
            `[nanoBananaProvider] Não implementado ainda. Endpoint: ${NANO_BANANA_BASE_URL}`
        );
    },
};
