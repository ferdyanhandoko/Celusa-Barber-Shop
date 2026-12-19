import React from 'react';

export const RATIOS = {
  'hero-poster': [1344, 756],
  'hero-poster-mobile': [895, 1120],
  'tools-flatlay': [1248, 832],
  'interior-detail': [895, 1120],
  'craft-consult': [895, 1120],
  'craft-cut': [895, 1120],
  'craft-detail': [895, 1120],
  'craft-finish': [895, 1120],
  'look-crop': [895, 1120],
  'look-slick': [895, 1120],
  'look-fade': [895, 1120],
  'look-beard': [895, 1120],
  'look-statement': [895, 1120],
  'transform-before': [895, 1120],
  'transform-after': [895, 1120],
  'barber-02': [864, 1152],
  'barber-03': [864, 1152],
  'barber-04': [864, 1152],
};

export const DEFAULT_WIDTHS = {
  'hero-poster': [1344, 1920],
  'hero-poster-mobile': [640, 895],
  'tools-flatlay': [800, 1248],
  'interior-detail': [640, 895],
  'craft-consult': [640, 895],
  'craft-cut': [640, 895],
  'craft-detail': [640, 895],
  'craft-finish': [640, 895],
  'look-crop': [640, 895],
  'look-slick': [640, 895],
  'look-fade': [640, 895],
  'look-beard': [640, 895],
  'look-statement': [640, 895],
  'transform-before': [640, 895],
  'transform-after': [640, 895],
  'barber-02': [640, 864],
  'barber-03': [640, 864],
  'barber-04': [640, 864],
};

export function srcSet(name, widths, format) {
  return widths.map((w) => `/media/${name}-${w}.${format} ${w}w`).join(', ');
}

export function Picture({
  name,
  alt,
  widths,
  sizes = '100vw',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority,
  ariaHidden = false,
}) {
  const ws = widths || DEFAULT_WIDTHS[name] || [640, 895];
  const [w, h] = RATIOS[name] || [895, 1120];
  return (
    <picture className={`picture ${className}`.trim()}>
      <source type="image/avif" srcSet={srcSet(name, ws, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, ws, 'webp')} sizes={sizes} />
      <img
        src={`/media/${name}-${ws[ws.length - 1]}.webp`}
        alt={ariaHidden ? '' : alt}
        aria-hidden={ariaHidden ? 'true' : undefined}
        width={w}
        height={h}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={imgClassName}
        draggable="false"
      />
    </picture>
  );
}

export default Picture;
