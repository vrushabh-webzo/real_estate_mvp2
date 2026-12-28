import { img, srcSet } from '../../lib/img'

export default function Photo({ id, alt = '', ratio, sizes = '100vw', className = '', eager = false }) {
  return (
    <img
      src={img(id, 1200, ratio && Math.round(1200 / ratio))}
      srcSet={srcSet(id, ratio)}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={ratio ? { aspectRatio: ratio } : undefined}
      className={`w-full bg-line object-cover ${className}`}
    />
  )
}
