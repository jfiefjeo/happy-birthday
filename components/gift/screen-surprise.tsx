'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const BURST = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  symbol: i % 2 === 0 ? '❤' : '•',
  x: Math.cos((i / 10) * Math.PI * 2) * (70 + (i % 3) * 30),
  y: Math.sin((i / 10) * Math.PI * 2) * (70 + (i % 3) * 30),
}))

export function ScreenSurprise() {
  const [revealed, setRevealed] = useState(false)

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-secondary/40 px-6 py-20 text-center">
      <div className="relative flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="question"
              className="flex flex-col items-center"
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <Image
                  src="/images/cat-hero.png"
                  alt="Котик что-то задумал"
                  width={220}
                  height={220}
                  className="h-48 w-48 object-contain mix-blend-multiply"
                />
              </motion.div>
              <motion.p
                className="mt-6 font-serif text-2xl font-bold md:text-3xl"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                Но я кое-что забыл…
              </motion.p>
              <motion.button
                type="button"
                onClick={() => setRevealed(true)}
                className="mt-8 rounded-full bg-accent px-10 py-4 text-lg font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-transform hover:scale-105 active:scale-95"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                Что?
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="answer"
              className="relative flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              {/* burst of hearts and seeds */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {BURST.map((b) => (
                  <motion.span
                    key={b.id}
                    className={b.symbol === '❤' ? 'absolute text-xl text-accent' : 'absolute text-sm text-foreground/50'}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                    animate={{ x: b.x, y: b.y, opacity: 0, scale: 1.3 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                  >
                    {b.symbol}
                  </motion.span>
                ))}
              </div>

              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 1.2, repeat: 2, ease: 'easeInOut', delay: 0.3 }}
              >
                <Image
                  src="/images/cat-watermelon.png"
                  alt="Котик радостно держит огромный кусочек арбуза"
                  width={280}
                  height={280}
                  className="h-64 w-64 object-contain mix-blend-multiply md:h-72 md:w-72"
                />
              </motion.div>

              <motion.h2
                className="mt-6 font-serif text-2xl font-bold text-balance md:text-4xl"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Конечно же, арбуз.{' '}
                <span aria-hidden="true">🍉</span>
              </motion.h2>

              <motion.p
                className="mt-4 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Я не мог сделать подарок для тебя и не добавить хотя бы один.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
