'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ImageOff } from 'lucide-react'

/**
 * Fills its (positioned) parent. If the optimised version fails (slow image
 * host), it loads the original file, then settles for a sky tile.
 */
export function PostImage({ src, alt, sizes, eager = false, className = '' }: { src: string; alt: string; sizes: string; eager?: boolean; className?: string }) {
  const [failures, setFailures] = useState(0)
  const direct = src.startsWith('/') || /\.(svg|gif)(\?|$)/i.test(src)
  if (!src || failures > (direct ? 0 : 1)) {
    return (
      <span className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(160deg,#8fc0ff,#dcebff)] text-white" aria-hidden="true">
        <ImageOff className="h-7 w-7 opacity-80" />
      </span>
    )
  }
  return (
    <Image
      key={failures}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      unoptimized={direct || failures > 0}
      onError={() => setFailures((count) => count + 1)}
      className={`object-cover ${className}`}
    />
  )
}
