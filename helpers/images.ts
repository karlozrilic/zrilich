import type { SyntheticEvent } from 'react';

// an image is either the name of a file in public/images/projects or the full URL of an uploaded one
export const projectImageSrc = (image: string) => /^https?:\/\//.test(image) ? image : `/images/projects/${image}.svg`;

// shown when an image is missing or can't be loaded
export const DEFAULT_IMAGE = '/images/default.svg';

export function fallbackToDefault({ currentTarget: img }: SyntheticEvent<HTMLImageElement>) {
    // or it would try forever if the default one is missing too
    if (!img.src.endsWith(DEFAULT_IMAGE)) img.src = DEFAULT_IMAGE;
}
