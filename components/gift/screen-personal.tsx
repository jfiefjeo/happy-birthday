import { Reveal } from './reveal'

export function ScreenPersonal() {
  return (
    <section id="personal" className="flex min-h-svh flex-col items-center justify-center px-6 py-20">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <Reveal>
          <h2 className="font-serif text-2xl font-bold text-balance md:text-4xl">А теперь серьёзно.</h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 space-y-5 text-lg leading-relaxed text-pretty md:text-xl">
          <p>
            Я не знаю, насколько хорошо у меня получится выразить всё словами, но всё равно хочу
            попробовать.
          </p>
          <p>Я правда очень рад, что ты появилась в моей жизни.</p>
          <p>
            За довольно короткое время ты стала для меня человеком, о котором я думаю намного чаще, чем
            мог бы предположить.
          </p>
          <p>
            Мне нравится проводить с тобой время, разговаривать, смеяться над всякой ерундой и просто
            знать, что ты есть.
          </p>
          <p>
            Иногда даже обычный день становится немного лучше только потому, что я могу написать тебе.
          </p>
          <p className="font-semibold">
            И я хочу, чтобы ты знала: ты действительно очень важна для меня.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-10">
          <a
            href="#wish"
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-3 font-semibold text-secondary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            Продолжить →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
