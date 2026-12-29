interface PhotoProps {
  /** File name in public/photos, without the width suffix */
  name: string
  /** Widths that exist on disk, smallest first */
  widths: number[]
  /** Size of the largest file, so the browser can reserve space */
  width: number
  height: number
  sizes: string
  alt: string
  className?: string
  priority?: boolean
}

export function Photo({
  name,
  widths,
  width,
  height,
  sizes,
  alt,
  className,
  priority = false,
}: PhotoProps) {
  const src = (w: number) => `/photos/${name}-${w}.webp`

  return (
    <img
      srcSet={widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      src={src(widths[widths.length - 1])}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      className={className}
    />
  )
}
