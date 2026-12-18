import type { SyntheticEvent } from 'react';

// the bucket blocks addresses it doesn't know, so images are requested with referrerPolicy='no-referrer'
// shown when an image is missing or can't be loaded
export const DEFAULT_IMAGE = '/images/default.svg';

export function fallbackToDefault({ currentTarget: img }: SyntheticEvent<HTMLImageElement>) {
    // or it would try forever if the default one is missing too
    if (!img.src.endsWith(DEFAULT_IMAGE)) img.src = DEFAULT_IMAGE;
}
