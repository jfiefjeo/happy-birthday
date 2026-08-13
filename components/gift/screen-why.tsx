import Image from 'next/image'
import { FloatingDecor } from './floating-decor'
import { Reveal } from './reveal'

export function ScreenWhy() {
  return (
    <section
      id="why"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-secondary/50 px-6 py-20"
    >
      <FloatingDecor count={6} />

      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <Reveal>
          <h2 className="font-serif text-2xl font-bold text-balance md:text-4xl">
            Почему не просто подарок?
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 space-y-5 text-lg leading-relaxed text-pretty md:text-xl">
          <p>Я мог просто отправить тебе подарок в телеграме.</p>
          <p>
            Мог купить что-нибудь милое с арбузом.{' '}
            <span aria-hidden="true">🍉</span>
          </p>
          <p>Мог просто написать несколько слов.</p>
          <p className="font-semibold">Но всё это показалось мне слишком обычным.</p>
          <p>Поэтому я решил сделать кое-что сам.</p>
          <p className="text-muted-foreground">
            Может быть это не самый практичный подарок в мире… зато такой точно не купишь где-нибудь в
            магазине.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-10">
          <Image
            src="/images/cat-gift.png"
            alt="Котик пытается положить подарок в коробку, но достаёт кусочек арбуза"
            width={240}
            height={240}
            className="h-48 w-48 object-contain mix-blend-multiply md:h-60 md:w-60"
          />
        </Reveal>
      </div>
    </section>
  )
}
