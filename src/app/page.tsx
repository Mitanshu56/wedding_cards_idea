import { Celebrations } from '@/components/celebrations/celebrations'
import { Closing } from '@/components/closing/closing'
import { Doorway } from '@/components/doorway/doorway'
import { Hero } from '@/components/hero/hero'
import { Invitation } from '@/components/invitation/invitation'
import { Memories } from '@/components/memories/memories'
import { MusicButton } from '@/components/shared/music-button'
import { SceneObserver } from '@/components/shared/scene-observer'
import { Venue } from '@/components/venue/venue'

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#invitation">Skip to the invitation</a>
      <main>
        <Hero />
        <Invitation />
        <Celebrations />
        <Doorway />
        <Memories />
        <Closing />
        <Venue />
      </main>
      <MusicButton />
      <SceneObserver />
    </>
  )
}
