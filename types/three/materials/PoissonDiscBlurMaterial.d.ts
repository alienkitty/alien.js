import { RawShaderMaterial, TextureLoader, Vector2 } from 'three';

import type { TextureLoader as AlienTextureLoader } from '@alienkitty/space.js/three';

export interface PoissonDiscBlurMaterialOptions {
    blueNoisePath: string;
    blueNoiseResolution: Vector2;
}

/**
 * A Poisson-disc blur pass material.
 */
export class PoissonDiscBlurMaterial extends RawShaderMaterial {
    constructor(loader?: TextureLoader | AlienTextureLoader, options?: Partial<PoissonDiscBlurMaterialOptions>);
}
