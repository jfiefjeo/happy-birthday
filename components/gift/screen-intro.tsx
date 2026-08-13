'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FloatingDecor } from './floating-decor'

export function ScreenIntro() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      <FloatingDecor count={10} />

      <motion.h1
        className="font-serif text-3xl font-bold text-balance md:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        С днём рождения{' '}
        <span aria-hidden="true" className="text-accent">
          ❤️
        </span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        className="my-8"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        >
          <Image
            src="/images/cat-hero.png"
            alt="Милый котик сидит рядом с кусочком арбуза"
            width={280}
            height={280}
            priority
            className="h-56 w-56 object-contain mix-blend-multiply md:h-72 md:w-72"
          />
        </motion.div>
      </motion.div>

      <motion.p
        className="max-w-md text-lg leading-relaxed text-pretty md:text-xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        Я приготовил для тебя кое-что особенное.
      </motion.p>

      <motion.p
        className="mt-2 text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        Только для тебя.
      </motion.p>

      <motion.a
        href="#why"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-10 py-4 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105 active:scale-95"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        Открыть →
      </motion.a>
    </section>
  )
}
