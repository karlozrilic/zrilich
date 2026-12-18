import type { SyntheticEvent } from 'react';

export const DEFAULT_IMAGE = '/images/default.svg';

export function fallbackToDefault({ currentTarget: img }: SyntheticEvent<HTMLImageElement>) {
    // or it would try forever if the default one is missing too
    if (!img.src.endsWith(DEFAULT_IMAGE)) img.src = DEFAULT_IMAGE;
}
