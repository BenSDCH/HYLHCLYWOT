import { useEffect, useRef, useState } from 'react'

const factors = [
  { name: 'Desire', track: 'Messy Playlist', art: 'messy-playlist', color: 'Red', hex: '#a3243c', tint: '#fae6e6', words: 'Passion · Preference · Intuition', quote: 'What do I feel drawn to?', description: 'Like a playlist that jumps genres because every track is a favorite, you follow passion, personal taste, and intuition over categories.' },
  { name: 'Logic', track: 'Well-Organized Playlist', art: 'organized-playlist', color: 'Blue', hex: '#254b9b', tint: '#e6edf9', words: 'Reasoning · Evidence · Calculation', quote: 'What makes the most sense?', description: 'Like a playlist sorted by genre, tempo, or era, you use facts and clear criteria to work out what fits.' },
  { name: 'Inner Space', track: 'Headphones', art: 'headphones', color: 'Green', hex: '#286148', tint: '#e5eee5', words: 'Self-alignment · Reflection · Focus', quote: 'What aligns with who I am?', description: 'Like putting on headphones, you make room for your inner world. The outcome serves your own needs or values rather than an audience.' },
  { name: 'Resonance', track: 'Speaker', art: 'speaker', color: 'Yellow', hex: '#785616', tint: '#faefd4', words: 'Connection · Shared meaning · Common good', quote: 'What will connect with others?', description: 'Like a jukebox playing to the room, you think about how a choice can bring others together and serve the common good.' },
]

const pairs = [
  { name: 'Input Pair', side: 'A', question: 'How do you take in and sort what matters?', indices: [0, 1] },
  { name: 'Output Pair', side: 'B', question: 'Who is the outcome meant to serve?', indices: [2, 3] },
]

const scenarios = [
  { title: 'An unexpected opportunity', prompt: 'You’re offered a role on a new project. You have one day to decide.', options: ['Whether the idea genuinely excites me.', 'A comparison of the time, risks, and benefits.', 'Whether it fits the direction I’ve set for myself.', 'Who I’d work with and what we could build together.'] },
  { title: 'A free Saturday', prompt: 'Your plans fall through, and the whole day is yours.', options: ['I do whatever sounds most fun in the moment.', 'I choose the activity that makes best use of my time.', 'I check in with myself and decide what I need.', 'I see who’s free and find something we’d enjoy together.'] },
  { title: 'A decision at odds', prompt: 'Your group can’t agree on how to approach a shared task.', options: ['I share the idea I have the strongest feeling about.', 'I suggest comparing the options against the same criteria.', 'I take a moment to work out what I can stand behind.', 'I listen for common ground that could bring people together.'] },
  { title: 'Two places to call home', prompt: 'You’re moving, and there are two neighborhoods you could live in.', options: ['The one I fell for the first time I walked through it.', 'The better match for my budget, commute, and needs.', 'The place where I can live at my own pace.', 'The place where I can imagine feeling part of a community.'] },
  { title: 'Starting from scratch', prompt: 'You have a month to make something of your own.', options: ['An idea I can’t stop thinking about.', 'A clear goal and a plan I can realistically finish.', 'A topic that gives me space to explore something meaningful to me.', 'A conversation about something others would find useful.'] },
  { title: 'A change of course', prompt: 'A plan you’ve worked hard on no longer feels right.', options: ['My gut feeling about what I’d rather do instead.', 'A fresh look at what’s working and what isn’t.', 'Time alone to consider whether the plan still fits my values.', 'A check-in with the people the change would affect.'] },
  { title: 'An invitation to speak', prompt: 'You’re invited to give a short talk on any topic.', options: ['I’d pick the topic I can’t wait to talk about.', 'I’d pick a topic I can explain clearly with solid examples.', 'I’d pick something that reflects what matters to me.', 'I’d pick something that could get the audience talking to each other.'] },
  { title: 'A gift for a friend', prompt: 'You want to give a friend something meaningful.', options: ['Something that catches my eye and just feels right.', 'Something practical I know they’ll use.', 'Something I’d feel proud to give, even if it’s unconventional.', 'Something that celebrates a memory or experience we share.'] },
  { title: 'Making a mix', prompt: 'You’re saving songs for a playlist without a preset theme.', options: ['Add any track I love, even if the genres clash.', 'Set a genre or tempo range so I can sort what fits.', 'Pick songs that give me space to tune in to myself.', 'Pick songs I’d want to hear with other people.'] },
  { title: 'A new release', prompt: 'An artist you’ve never heard of has a new album out.', options: ['Play the track with the title or cover that grabs me.', 'Look up the genre, credits, and reviews before choosing a track.', 'Listen alone so I can notice my own response without outside opinions.', 'Ask a friend to listen with me so we can compare impressions.'] },
  { title: 'Music for the room', prompt: 'Someone hands you the music controls at a casual gathering.', options: ['Play the song I’m most excited to hear right now.', 'Use tempo and volume to pick a track that fits the setting.', 'Choose something that lets me stay comfortable and present.', 'Read the room and pick something that could get people involved.'] },
  { title: 'A concert ticket', prompt: 'You can only go to one of several shows this month.', options: ['Go to the show I feel most excited about.', 'Compare ticket cost, travel time, and set length.', 'Choose the show I’d most enjoy experiencing on my own terms.', 'Choose a show I can turn into a shared night with friends.'] },
  { title: 'Learning an instrument', prompt: 'You have time to practice one piece this week.', options: ['Start with the song I’ve always wanted to play.', 'Pick a piece that builds a specific skill at my current level.', 'Choose a piece that makes practice feel like time for myself.', 'Learn a piece I could play with or for someone else.'] },
  { title: 'One open slot', prompt: 'A neighborhood music event has room for one more act. You’re helping choose it.', options: ['Back the act whose performance moved me most.', 'Compare the acts using the same criteria, including setup and sound needs.', 'Take time to decide which choice I can stand behind on my own.', 'Ask which act would help more people in the neighborhood feel included.'] },
  { title: 'A song for the commute', prompt: 'You have a short trip ahead and time for a few tracks.', options: ['Go straight to the track I’m craving today.', 'Queue tracks whose combined length fits the trip.', 'Put on something that gives me a quiet mental boundary.', 'Play something that gives me a way to connect with someone later.'] },
  { title: 'Sharing something you made', prompt: 'You’ve recorded a short piece of music and are deciding what to do with it.', options: ['Share it while I’m still excited about how it sounds.', 'Check the recording against a few quality criteria first.', 'Keep it for myself if making it was the part that mattered.', 'Share it where it could invite a conversation or help someone feel understood.'] },
]

const orders = [[0, 1, 2, 3], [2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0], [2, 1, 0, 3], [0, 3, 2, 1], [1, 0, 3, 2], [3, 0, 1, 2]]
const opposites = [1, 0, 3, 2] as const
const roles = [
  { key: 'natural', label: 'Natural pull', question: 'Which approach would you reach for first?' },
  { key: 'friction', label: 'Friction', question: 'Which approach would feel least natural to rely on?' },
] as const
type Choice = typeof roles[number]['key']
type Answer = Partial<Record<Choice, number>>

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M7 6h11v11' : 'M3.5 12h16m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function FactorArt({ index, className = '' }: { index: number; className?: string }) {
  const [failed, setFailed] = useState(false)
  const factor = factors[index]!
  return <span className={`relative grid shrink-0 place-items-center overflow-hidden ${className}`} aria-hidden="true">
    {failed ? <span className="font-mono text-sm font-semibold text-current">0{index + 1}</span> : <img alt="" src={`${import.meta.env.BASE_URL}factors/${factor.art}.jpeg`} width={1024} height={1024} className="size-full object-contain mix-blend-multiply" onError={() => setFailed(true)} />}
  </span>
}

function FieldMap() {
  return <figure className="min-w-0 border border-[#2f2b25] bg-[#24231e] p-3.5 text-[#fbf7e9] shadow-[5px_5px_0_#dfd6c6] sm:p-4">
    <figcaption className="mb-3 flex items-center justify-between gap-2 font-mono text-[12px] font-medium uppercase tracking-[.13em]">
      <span><span className="mr-2 inline-block size-2 rounded-full bg-[#f28b77]" />NTM / 001</span><span>The decision mix</span>
    </figcaption>
    {pairs.map(pair => <div key={pair.side} className="mt-2.5 first:mt-0">
      <div className="flex items-center justify-between gap-2 border border-[#514b40] bg-[#34322b] px-2.5 py-1.5 font-mono text-[12px] font-medium uppercase tracking-[.12em]"><span>Side {pair.side} / {pair.name}</span><span aria-hidden="true">↔</span></div>
      <div className="grid grid-cols-2 gap-px bg-[#514b40]">
        {pair.indices.map(index => {
          const factor = factors[index]!
          return <div key={factor.name} style={{ backgroundColor: factor.tint, color: factor.hex }} className="relative grid min-w-0 content-between justify-items-center bg-[radial-gradient(currentColor_0.45px,transparent_0.45px)] [background-size:26px_26px] px-2 pb-3 text-center">
            <span className="absolute left-2 top-2 font-mono text-[12px] font-medium sm:left-3">0{index + 1}</span>
            <FactorArt key={index} index={index} className="aspect-square w-[80%] max-w-[151px]" />
            <span className="text-sm font-bold leading-tight sm:text-base">{factor.track}</span>
          </div>
        })}
      </div>
    </div>)}
  </figure>
}

const solidButton = 'inline-flex min-h-12 items-center justify-center gap-7 bg-[#ab3e2c] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#893022] focus-visible:outline-[#2a2721] disabled:cursor-not-allowed disabled:bg-[#e7dfd3] disabled:text-[#61594b]'
const plainButton = 'inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-[#302d26] underline-offset-4 hover:underline'
const choiceCard = 'relative flex min-h-[62px] cursor-pointer items-center gap-3 border border-[#cfc7b8] bg-[#fbf9f3] px-3 py-2.5 text-[15px] leading-snug hover:border-[#ab3e2c] has-checked:border-[#ab3e2c] has-checked:bg-[#f8e9e2] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#26241e]'

export default function App() {
  const [view, setView] = useState<'home' | 'quiz' | 'resolve' | 'result'>('home')
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [confirmed, setConfirmed] = useState<number | null>(null)
  const [detail, setDetail] = useState<number | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const initial = useRef(true)
  const theory = useRef<HTMLElement>(null)
  const navigateToTheory = useRef(false)
  const answered = answers.some(answer => answer?.natural !== undefined || answer?.friction !== undefined)
  const evidence = factors.map((factor, index) => {
    const natural = answers.filter(answer => answer?.natural === index).length
    const friction = answers.filter(answer => answer?.friction === index).length
    return { ...factor, index, natural, friction }
  })
  const profiles = evidence.map(main => {
    const opposite = evidence[opposites[main.index]!]!
    return { main, opposite, score: main.natural + opposite.friction }
  })
  const highest = Math.max(...profiles.map(profile => profile.score))
  const leaders = profiles.filter(profile => profile.score === highest)
  const result = leaders.find(profile => profile.main.index === confirmed) ?? leaders[0]!
  const secondary = evidence.filter(factor => factor.index !== result.main.index && factor.index !== result.opposite.index)
  const scenario = scenarios[step]!
  const response = answers[step]
  const complete = response?.natural !== undefined && response?.friction !== undefined

  useEffect(() => {
    if (initial.current) { initial.current = false; return }
    if (navigateToTheory.current && view === 'home') {
      navigateToTheory.current = false
      theory.current?.focus()
    } else {
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
    }
  }, [view, step])

  function start() { setAnswers([]); setConfirmed(null); setStep(0); setView('quiz') }
  function select(key: Choice, index: number) {
    setConfirmed(null)
    setAnswers(previous => {
      const updated = [...previous]
      const other = key === 'natural' ? 'friction' : 'natural'
      const current = previous[step]
      updated[step] = { ...current, [key]: index, [other]: current?.[other] === index ? undefined : current?.[other] }
      return updated
    })
  }
  function openTheory() {
    if (view === 'home') theory.current?.focus()
    else { navigateToTheory.current = true; setView('home') }
  }
  function next() {
    if (!complete) return
    if (step < scenarios.length - 1) setStep(step + 1)
    else if (leaders.length > 1) setView('resolve')
    else setView('result')
  }

  return <div className="min-h-screen bg-[#f6f3ea] text-[#26241e]">
    <header className="border-b border-[#dcd6c9]">
      <div className="mx-auto flex min-h-[72px] max-w-[1328px] items-center justify-between gap-3 px-5 sm:px-10 lg:px-14">
        <button type="button" onClick={() => setView('home')} className="flex min-h-11 items-center gap-2.5 text-left text-[17px] font-bold tracking-[-.04em]">
          <span aria-hidden="true" className="grid size-7 grid-cols-2 grid-rows-2 gap-[3px]"><i className="rounded-full bg-[#b84430]" /><i className="bg-[#4066a9]" /><i className="bg-[#4a7657]" /><i className="rounded-full bg-[#ce9b32]" /></span>
          Null to Main<span className="hidden font-mono text-[12px] font-medium tracking-normal text-[#656055] sm:inline"> / LISTENING EDITION</span>
        </button>
        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-7">
          <button type="button" onClick={openTheory} className={`${plainButton} hidden sm:inline-flex`}>The theory</button>
          <button type="button" onClick={() => { if (view === 'quiz' || view === 'resolve') setView('home'); else if (answered && view === 'home') setView('quiz'); else start() }} className="inline-flex min-h-11 items-center gap-2 border border-[#b9b1a3] px-3 text-sm font-semibold transition-colors hover:bg-[#eae4d7] sm:px-4">{view === 'quiz' || view === 'resolve' ? 'Exit assessment' : view === 'home' && answered ? 'Resume assessment' : 'Take assessment'} <Arrow diagonal /></button>
        </nav>
      </div>
    </header>

    {view === 'home' && <main>
      <section className="border-b border-[#dcd6c9] bg-[radial-gradient(#ded7c8_0.7px,transparent_0.7px)] [background-size:16px_16px]">
        <div className="mx-auto grid max-w-[1328px] items-center gap-9 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-14 lg:py-[60px]">
          <div>
            <p className="inline-flex items-center gap-2 border border-[#d3a79b] bg-[#f5e8e0] px-2.5 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-[.14em] text-[#943824]"><span className="size-1.5 rounded-full bg-current" /> An interactive theory of choice · Vol. 01</p>
            <h1 ref={heading} tabIndex={-1} className="mt-5 text-[clamp(4.15rem,9vw,8.1rem)] font-semibold leading-[.83] tracking-[-.093em] outline-none">Null <span className="font-normal italic tracking-[-.09em]">to</span><br /><span className="text-[#ab3e2c]">Main.</span></h1>
            <p className="mt-6 max-w-[490px] text-[clamp(1.25rem,2.7vw,1.7rem)] font-semibold leading-[1.15] tracking-[-.04em]">Your listening habit might leaks pattern on how you think</p>
            <p className="mt-3 max-w-[440px] text-[17px] leading-[1.55] text-[#514d43]">Your <strong className="font-semibold text-[#28251e]">Main</strong> is the way of deciding that feels natural. Your <strong className="font-semibold text-[#28251e]">Null</strong> is its opposite: a way you can still use, but that tends to take more effort.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="button" className={solidButton} onClick={() => answered ? setView('quiz') : start()}>{answered ? 'Resume assessment' : 'Find my Main & Null'} <Arrow /></button>
              <span className="font-mono text-[12px] font-medium uppercase tracking-[.08em] text-[#5d574b]">{scenarios.length} scenarios · 2 picks each</span>
            </div>
          </div>
          <FieldMap />
        </div>
      </section>

      <section ref={theory} tabIndex={-1} aria-labelledby="forces" className="mx-auto max-w-[1328px] px-5 pb-11 pt-9 outline-none sm:px-10 sm:pt-11 lg:px-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div><p className="font-mono text-[12px] font-semibold uppercase tracking-[.16em] text-[#8f3827]">01 / The framework</p><h2 id="forces" className="mt-1.5 text-[clamp(2.25rem,4.2vw,3.65rem)] font-semibold leading-none tracking-[-.075em]">The four forces</h2></div>
          <p className="max-w-[380px] text-sm leading-relaxed text-[#554e43]">One pair gives you your Main and its opposite, your Null. The other pair stays secondary: either factor can come into play depending on the situation.</p>
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          {pairs.map(pair => <section key={pair.side} className="min-w-0 border border-[#d9d3c6] bg-[#eee9dd] p-3.5">
            <header className="mb-3">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[.13em] text-[#8f3827]">Side {pair.side}</p>
              <h3 className="text-2xl font-semibold leading-tight tracking-[-.045em]">{pair.name}</h3>
              <p className="mt-1 text-sm text-[#554e43]">{pair.question}</p>
            </header>
            <div className="grid items-start gap-2.5 sm:grid-cols-2">{pair.indices.map(index => {
              const factor = factors[index]!
              return <article key={factor.name} style={{ borderTopColor: factor.hex }} className="border border-t-[3px] border-[#d9d3c6] bg-[#fbf9f3]">
            <button type="button" aria-expanded={detail === index} aria-controls={`factor-${index}`} onClick={() => setDetail(detail === index ? null : index)} className="group block w-full p-4 text-left hover:bg-[#f0ebe1]">
              <span className="mb-3.5 flex items-center justify-between">
                <span style={{ color: factor.hex, backgroundColor: factor.tint }}><FactorArt index={index} className="size-12" /></span>
                <span className="flex items-center gap-2.5 font-mono text-[12px] font-medium uppercase tracking-[.1em] text-[#5d564b]">0{index + 1} / {factor.color}<span aria-hidden="true" className="text-base leading-none">{detail === index ? '−' : '+'}</span></span>
              </span>
              <span className="block text-[22px] font-semibold leading-tight tracking-[-.045em]">{factor.track}</span>
              <span style={{ color: factor.hex }} className="mt-1 block text-sm font-semibold">{factor.name}</span>
              <span className="mt-1.5 block text-sm leading-snug text-[#554e43]">{factor.words}</span>
            </button>
            <div id={`factor-${index}`} hidden={detail !== index} className="border-t border-[#d9d3c6] px-4 py-3 text-sm leading-relaxed text-[#554e43]"><p style={{ color: factor.hex }} className="font-semibold">{factor.quote}</p><p className="mt-1">{factor.description}</p></div>
              </article>
            })}</div>
          </section>)}
        </div>
        <div className="mt-6 border-l-2 border-[#ab3e2c] pl-4 text-sm leading-relaxed text-[#554e43]"><p className="max-w-[750px]"><strong className="text-[#28251e]">For example:</strong> If Red is your Main, desire and intuition come naturally. Blue is your Null: you can reason through a choice, but starting there may feel effortful. Green and Yellow are still available as secondary ways of deciding.</p></div>
        <p className="mt-5 max-w-[740px] text-sm leading-relaxed text-[#554e43]">Inspired by Max Weber’s idea that social action can have different motives, Null to Main is an original framework for thinking about choice. It isn’t a validated personality test.</p>
      </section>
    </main>}

    {view === 'quiz' && <main className="mx-auto max-w-[980px] px-5 py-9 sm:px-10 sm:py-14">
      <div className="flex items-center justify-between gap-3 font-mono text-[12px] font-semibold uppercase tracking-[.12em] text-[#5d574b]"><span className="text-[#943824]">02 / The assessment</span><span>Track {step + 1} of {scenarios.length}</span></div>
      <div className="mt-3 flex gap-1 sm:gap-1.5" aria-hidden="true">{scenarios.map((item, i) => <span key={item.title} className={`h-1.5 flex-1 ${i === step ? 'bg-[#ab3e2c]' : answers[i]?.natural !== undefined && answers[i]?.friction !== undefined ? 'bg-[#bc8374]' : 'bg-[#ded8ca]'}`} />)}</div>
      <h1 ref={heading} tabIndex={-1} className="mt-8 text-[clamp(2.65rem,7vw,4.4rem)] font-semibold leading-[.97] tracking-[-.075em] outline-none">{scenario.title}</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-[#514d43]">{scenario.prompt}</p>
      <p className="mt-1 text-sm text-[#554e43]">Pick a different approach for each prompt.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {roles.map(({ key, label, question }) => <fieldset key={key} className="min-w-0">
          <legend className="mb-3 text-base font-semibold leading-snug"><span className="mb-1 block font-mono text-[12px] uppercase tracking-[.14em] text-[#943824]">{label}</span>{question}</legend>
          <div className="grid gap-2.5">
            {orders[step % orders.length]!.map((index, optionIndex) => <label key={index} className={choiceCard}>
              <input className="peer sr-only" type="radio" name={`${step}-${key}`} checked={response?.[key] === index} onChange={() => select(key, index)} />
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center border border-[#cfc7b8] font-mono text-sm peer-checked:border-[#ab3e2c] peer-checked:bg-[#ab3e2c] peer-checked:text-white">{String.fromCharCode(65 + optionIndex)}</span>{scenario.options[index]}
            </label>)}
          </div>
        </fieldset>)}
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" className={plainButton} onClick={() => step > 0 ? setStep(step - 1) : setView('home')}><span aria-hidden="true" className="rotate-180"><Arrow /></span> Back</button>
        <button type="button" className={solidButton} onClick={next} disabled={!complete}>{step === scenarios.length - 1 ? 'Continue to results' : 'Next scenario'} <Arrow /></button>
      </div>
    </main>}

    {view === 'resolve' && <main className="mx-auto max-w-[810px] px-5 py-10 sm:px-10 sm:py-14">
      <p className="font-mono text-[12px] font-semibold uppercase tracking-[.15em] text-[#943824]">02 / One last reflection</p>
      <h1 ref={heading} tabIndex={-1} className="mt-4 text-[clamp(2.65rem,7vw,4.4rem)] font-semibold leading-[.97] tracking-[-.075em] outline-none">Which pair feels more like you?</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-[#514d43]">These profiles matched your answers equally well. Think about real choices you’ve made: which contrast best describes what comes naturally and what takes more effort?</p>
      <fieldset className="mt-5 min-w-0">
        <legend className="mb-2 text-sm font-semibold">Choose the closest fit</legend>
        <div className="grid gap-2.5">{leaders.map(({ main, opposite }) => <label key={main.index} className={choiceCard}>
          <input type="radio" className="size-5 shrink-0 accent-[#ab3e2c]" name="closest-profile" checked={confirmed === main.index} onChange={() => setConfirmed(main.index)} />
          <span><strong style={{ color: main.hex }}>{main.name}</strong> comes naturally; <strong style={{ color: opposite.hex }}>{opposite.name}</strong> takes more effort.</span>
        </label>)}</div>
      </fieldset>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button type="button" className={plainButton} onClick={() => setView('quiz')}><span aria-hidden="true" className="rotate-180"><Arrow /></span> Back</button>
        <button type="button" className={solidButton} disabled={confirmed === null} onClick={() => setView('result')}>See my profile <Arrow /></button>
      </div>
    </main>}

    {view === 'result' && <main className="mx-auto max-w-[980px] px-5 py-10 sm:px-10 sm:py-14">
      <p className="font-mono text-[12px] font-semibold uppercase tracking-[.15em] text-[#943824]">03 / Your decision profile</p>
      <h1 ref={heading} tabIndex={-1} className="mt-4 text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[.98] tracking-[-.075em] outline-none">Your Main &amp; Null.</h1>
      <p className="mt-4 max-w-[680px] text-[17px] leading-relaxed text-[#514d43]">Your Main and Null sit on the <strong>{pairs[Math.floor(result.main.index / 2)]?.name}</strong>: <strong style={{ color: result.main.hex }}>{result.main.name}</strong> comes naturally, while <strong style={{ color: result.opposite.hex }}>{result.opposite.name}</strong> takes more effort. {leaders.length > 1 ? 'Your final reflection broke the tie between equally scored profiles.' : 'This pair had the strongest combined support in your answers.'}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {[{ factor: result.main, label: 'Main / Natural pull', copy: result.main.description }, { factor: result.opposite, label: 'Null / Friction', copy: `When ${result.opposite.name} is your starting point, deciding may take more effort. It’s still an approach you can use.` }].map(({ factor, label, copy }) => <section key={label} style={{ backgroundColor: factor.tint, borderTopColor: factor.hex }} className="border border-t-[3px] border-[#d4ccbd] p-5">
          <p style={{ color: factor.hex }} className="flex items-center justify-between gap-2 font-mono text-[12px] font-semibold uppercase tracking-[.12em]">{label}<FactorArt key={factor.index} index={factor.index} className="size-14" /></p>
          <h2 className="text-3xl font-semibold tracking-[-.055em]">{factor.track}</h2>
          <p style={{ color: factor.hex }} className="mt-1 text-sm font-semibold">{factor.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#514d43]">{copy}</p>
        </section>)}
      </div>
      <section className="mt-3 border border-[#d4ccbd] bg-[#fbf9f3] p-5">
        <h2 className="text-xl font-semibold tracking-[-.04em]">Your secondary pair: {pairs[1 - Math.floor(result.main.index / 2)]?.name}</h2>
        <p className="mt-1 text-sm leading-relaxed text-[#554e43]"><strong style={{ color: secondary[0]?.hex }}>{secondary[0]?.track}</strong> and <strong style={{ color: secondary[1]?.hex }}>{secondary[1]?.track}</strong> can both shape your choices. Which one you use can depend on the situation.</p>
      </section>
      <section aria-labelledby="breakdown" className="mt-7 border border-[#d4ccbd] bg-[#fbf9f3] p-5 sm:p-7">
        <h2 id="breakdown" className="text-2xl font-semibold tracking-[-.05em]">How your answers added up</h2>
        <p className="mt-1 text-sm leading-relaxed text-[#554e43]">Each profile gets one point when its Main is your natural pick and one when its Null is your friction pick. Your profile scored {result.score} out of {scenarios.length * 2} possible points.</p>
        <table aria-labelledby="breakdown" className="mt-4 w-full border-collapse text-left text-sm">
          <thead><tr className="border-b border-[#d4ccbd]"><th scope="col" className="py-2 pr-2">Factor</th><th scope="col" className="px-1 py-2 text-center">Natural</th><th scope="col" className="px-1 py-2 text-center">Friction</th></tr></thead>
          <tbody>{evidence.map(factor => <tr key={factor.name} className="border-b border-[#e3ddd1] last:border-0"><th scope="row" style={{ color: factor.hex }} className="py-2 pr-2 font-semibold">{factor.name}</th><td className="px-1 py-2 text-center">{factor.natural}</td><td className="px-1 py-2 text-center">{factor.friction}</td></tr>)}</tbody>
        </table>
      </section>
      <p className="mt-4 text-sm leading-relaxed text-[#554e43]">This is a reflection on what feels natural, not a measure of what you’re capable of. Your answers can vary with context.</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <button type="button" className={solidButton} onClick={start}>Retake assessment <Arrow /></button>
        <button type="button" className={plainButton} onClick={() => { setStep(0); setView('quiz') }}>Review answers</button>
        <button type="button" className={plainButton} onClick={openTheory}>Explore the theory <Arrow diagonal /></button>
      </div>
    </main>}

    <footer className="border-t border-[#dcd6c9]">
      <div className="mx-auto flex max-w-[1328px] flex-wrap justify-between gap-2 px-5 py-5 font-mono text-[12px] font-medium uppercase tracking-[.08em] text-[#5d574b] sm:px-10 lg:px-14"><span>Null to Main / A study in choice</span><span>Answers aren’t saved after a refresh.</span></div>
    </footer>
  </div>
}
