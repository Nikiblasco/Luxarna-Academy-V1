import { useEffect, useRef, useState } from 'react'
import HomeHeader from '../components/home/HomeHeader'
import NextUpCard from '../components/home/NextUpCard'
import InboxNotice from '../components/home/InboxNotice'
import Corridor from '../components/home/Corridor'
import YourFloor from '../components/home/YourFloor'
import AllFloors from '../components/home/AllFloors'
import WelcomeSplash from '../components/home/WelcomeSplash'
import { ROLE_LABELS } from '../data/mockAcademy'
import { welcomeMessage } from '../content/voiceGuide'
import { useInbox } from '../lib/inbox'
import { trackStatuses } from '../lib/progress'
import { ROOM_STAGGER_MS } from '../lib/motion'
import { hasBeenWelcomed, markWelcomed } from '../lib/session'
import { useLearner } from '../state/learnerContext'
import { useVoiceGuide } from '../state/useVoiceGuide'

/**
 * splash:  welcome screen first (the app was just opened and nothing has been tapped yet)
 * animate: Home slides in, block by block, and the voice welcomes the learner
 * none:    already welcomed this session, so Home appears straight away
 */
type Intro = 'splash' | 'animate' | 'none'

function initialIntro(): Intro {
  if (hasBeenWelcomed()) return 'none'
  // Already tapped something (later on: the login button), so sound is allowed and the welcome screen can be skipped.
  return navigator.userActivation?.hasBeenActive ? 'animate' : 'splash'
}

// Entrance timing (ms): header, then Next up, then the ground floor room by room, then Your floor.
const NEXT_UP_DELAY = 350
const CORRIDOR_DELAY = 500

export default function HomePage() {
  const { learner } = useLearner()
  const { sayText } = useVoiceGuide()
  const { unread } = useInbox()
  const [intro, setIntro] = useState<Intro>(initialIntro)
  // Keeps the welcome screen on top while it lifts away.
  const [splashShown, setSplashShown] = useState(intro === 'splash')

  const core = trackStatuses('core', learner)
  const doneCount = core.filter((m) => m.status === 'done').length
  const roleLabel = learner.isAdmin ? 'Administrator' : ROLE_LABELS[learner.role]

  // Next up: the current core module, or once core is finished, the current module on their floor.
  const next =
    core.find((m) => m.status === 'current') ??
    (learner.isAdmin ? undefined : trackStatuses(learner.role, learner).find((m) => m.status === 'current'))

  const welcome = welcomeMessage(learner.firstName, next?.number)

  // Arrived with sound already allowed: greet as soon as Home appears.
  const autoGreet = useRef(intro === 'animate')
  useEffect(() => {
    if (!autoGreet.current) return
    autoGreet.current = false
    markWelcomed()
    sayText(welcome)
  }, [sayText, welcome])

  // Safety net: remove the welcome screen even if its exit animation never reports finishing.
  useEffect(() => {
    if (intro !== 'animate' || !splashShown) return
    const timer = window.setTimeout(() => setSplashShown(false), 1200)
    return () => window.clearTimeout(timer)
  }, [intro, splashShown])

  function enter() {
    markWelcomed()
    sayText(welcome) // inside the tap, so phones allow the sound
    setIntro('animate')
  }

  const animate = intro === 'animate'
  const floorDelay = CORRIDOR_DELAY + 120 + core.length * ROOM_STAGGER_MS + 80

  return (
    <>
      {splashShown && (
        <WelcomeSplash
          firstName={learner.firstName}
          leaving={intro !== 'splash'}
          onEnter={enter}
          onGone={() => setSplashShown(false)}
        />
      )}

      {intro !== 'splash' && (
        <>
          <HomeHeader
            firstName={learner.firstName}
            roleLabel={roleLabel}
            doneCount={doneCount}
            total={core.length}
            animate={animate}
          />

          <div className="mx-auto grid max-w-6xl gap-8 overflow-x-clip px-6 py-8 md:px-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
            <div className="space-y-8">
              {unread > 0 && <InboxNotice count={unread} enterDelay={animate ? NEXT_UP_DELAY : undefined} />}
              {next && <NextUpCard module={next} enterDelay={animate ? NEXT_UP_DELAY : undefined} />}
              <Corridor
                modules={core}
                title="Ground floor"
                subtitle="Core Standards. Everyone passes these first."
                preview={learner.isAdmin}
                enterDelay={animate ? CORRIDOR_DELAY : undefined}
              />
            </div>

            <aside className="lg:sticky lg:top-8">
              {learner.isAdmin ? (
                <AllFloors enterDelay={animate ? floorDelay : undefined} />
              ) : (
                <YourFloor
                  roleId={learner.role}
                  roleLabel={roleLabel}
                  remaining={core.length - doneCount}
                  enterDelay={animate ? floorDelay : undefined}
                />
              )}
            </aside>
          </div>
        </>
      )}
    </>
  )
}