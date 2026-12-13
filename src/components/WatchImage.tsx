import { useState } from 'react'
import heroFallback from '../assets/hero.png'

interface WatchImageProps {
  src: string
  alt: string
  className?: string
  fallback?: string
}

export function WatchImage({ src, alt, className, fallback = heroFallback }: WatchImageProps) {
  const [failed, setFailed] = useState(false)
  return (
    <img
      src={failed ? fallback : src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
