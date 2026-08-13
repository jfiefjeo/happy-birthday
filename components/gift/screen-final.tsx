'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Reveal } from './reveal'

function FallingDecor() {
  const items = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        symbol: i % 3 === 0 ? '❤' : '•',
        left: `${(i * 83) % 96}%`,
        size: 8 + ((i * 5) % 10),
        duration: 12 + ((i * 4) % 8),
        delay: (i * 1.7) % 10,
      })),
    [],
  )

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item) => (
        <motion.span
          key={item.id}
          className={item.symbol === '❤' ? 'absolute text-accent/35' : 'absolute text-foreground/20'}
          style={{ left: item.left, top: -20, fontSize: item.size }}
          animate={{ y: '110vh', rotate: [0, 20, -20, 0] }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'linear',
          }}
        >
          {item.symbol}
        </motion.span>
      ))}
    </div>
  )
}

export function ScreenFinal() {
  const [clicks, setClicks] = useState(0)
  const secretUnlocked = clicks >= 5

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      <FallingDecor />

      <div className="mx-auto flex max-w-xl flex-col items-center">
        <Reveal>
          <h2 className="font-serif text-3xl font-bold text-balance md:text-5xl">
            С днём рождения.{' '}
            <span aria-hidden="true" className="text-accent">
              ❤️
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 space-y-5 text-lg leading-relaxed text-pretty md:text-xl">
          <p>Спасибо тебе за всё, что между нами есть.</p>
          <p>
            Я надеюсь, что этот маленький подарок заставил тебя хотя бы немного улыбнуться.
          </p>
          <p>
            Я сделал его специально для тебя, потому что ты заслуживаешь чего-то особенного.
          </p>
        </Reveal>

        <Reveal delay={0.4} className="mt-12">
          <p className="text-sm text-muted-foreground">
            С любовью{' '}
            <span aria-hidden="true" className="text-accent">
              ❤️
            </span>
          </p>
        </Reveal>

        <AnimatePresence>
          {secretUnlocked && (
            <motion.div
              className="mt-10 max-w-sm rounded-3xl bg-secondary px-6 py-5 shadow-lg shadow-accent/10"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            >
              <p className="text-lg font-semibold leading-relaxed text-pretty text-secondary-foreground">
                Ты нашла секрет.{' '}
                <span aria-hidden="true">🍉</span>
              </p>
              <p className="mt-2 leading-relaxed text-pretty text-secondary-foreground">
                Так же, как ты нашла путь к моему сердцу — незаметно, но навсегда.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Secret watermelon in the corner */}
      <motion.button
        type="button"
        onClick={() => setClicks((c) => Math.min(c + 1, 5))}
        aria-label="Секретный арбуз"
        className="absolute bottom-6 right-6 text-2xl opacity-50 transition-opacity hover:opacity-100"
        whileTap={{ scale: 1.35, rotate: -12 }}
        animate={secretUnlocked ? { rotate: [0, 360] } : undefined}
        transition={{ duration: 0.8 }}
      >
        <span aria-hidden="true">🍉</span>
      </motion.button>
    </section>
  )
}
