import { ScreenFinal } from '@/components/gift/screen-final'
import { ScreenIntro } from '@/components/gift/screen-intro'
import { ScreenPersonal } from '@/components/gift/screen-personal'
import { ScreenSurprise } from '@/components/gift/screen-surprise'
import { ScreenWhy } from '@/components/gift/screen-why'
import { ScreenWish } from '@/components/gift/screen-wish'

export default function Page() {
  return (
    <main>
      <ScreenIntro />
      <ScreenWhy />
      <ScreenPersonal />
      <ScreenWish />
      <ScreenSurprise />
      <ScreenFinal />
    </main>
  )
}
