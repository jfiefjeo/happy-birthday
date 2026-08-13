'use client'

import { motion } from 'framer-motion'
import { Reveal } from './reveal'

const WISHES = [
  'Я не хочу ограничиваться обычными «счастья, здоровья и успехов».',
  'Я хочу, чтобы у тебя было как можно больше моментов, когда ты искренне улыбаешься.',
  'Чтобы рядом были люди, с которыми тебе действительно хорошо.',
  'Чтобы у тебя получалось то, чего ты хочешь.',
  'Чтобы этот новый год твоей жизни оказался наполнен хорошими воспоминаниями, неожиданными приятными моментами и людьми, которые тебя ценят.',
  'И чтобы причин для улыбки у тебя было намного больше, чем причин грустить.',
]

export function ScreenWish() {
  return (
    <section
      id="wish"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-muted/60 px-6 py-20"
    >
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <Reveal>
          <h2 className="font-serif text-2xl font-bold text-balance md:text-4xl">
            Чего я хочу тебе пожелать
          </h2>
        </Reveal>

        <div className="mt-8 space-y-6">
          {WISHES.map((wish, i) => (
            <motion.div
              key={wish}
              className="flex items-start gap-3 text-left"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
            >
              <motion.span
                aria-hidden="true"
                className="mt-1 shrink-0 text-accent"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 300, damping: 15, delay: i * 0.08 + 0.2 }}
              >
                ❤
              </motion.span>
              <p className="text-lg leading-relaxed text-pretty md:text-xl">{wish}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
