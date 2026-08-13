'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

const SYMBOLS = ['❤', '🍉', '•'] as const

type FloatingDecorProps = {
  count?: number
  className?: string
}

export function FloatingDecor({ count = 8, className = '' }: FloatingDecorProps) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        symbol: SYMBOLS[i % SYMBOLS.length],
        left: `${(i * 89) % 95}%`,
        top: `${(i * 37 + 8) % 90}%`,
        size: 10 + ((i * 7) % 12),
        duration: 6 + ((i * 3) % 5),
        delay: (i * 0.7) % 4,
      })),
    [count],
  )

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {items.map((item) => (
        <motion.span
          key={item.id}
          className={item.symbol === '❤' ? 'absolute text-accent/30' : item.symbol === '•' ? 'absolute text-foreground/20' : 'absolute opacity-25'}
          style={{ left: item.left, top: item.top, fontSize: item.size }}
          animate={{ y: [0, -14, 0], rotate: [0, 8, -8, 0] }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        >
          {item.symbol}
        </motion.span>
      ))}
    </div>
  )
}
