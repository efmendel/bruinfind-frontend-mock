'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { MagnifyingGlassIcon as MagnifyingGlass, PaperPlaneTiltIcon as PaperPlaneTilt, StarIcon as Star } from '@phosphor-icons/react/dist/ssr'

const QUERY = "I need an easy life science GE, I hate labs"

const COURSES = [
  { id: 'CLUSTER 70A', name: 'Evolution of the Cosmos and Life', gpa: '3.9', rating: '4.5', category: 'Life Science GE' },
  { id: 'LIFESCI 15',  name: 'Life: Concepts and Issues',        gpa: '3.8', rating: '4.4', category: 'Life Science GE' },
  { id: 'EEB 109',    name: 'Statistical Modeling of Biology',   gpa: '3.6', rating: '4.1', category: 'Life Science GE' },
] as const

type Course = (typeof COURSES)[number]
type Phase = 'typing' | 'sent' | 'thinking' | 'cards' | 'pause' | 'resetting'

function BotAvatar() {
  return (
    <div className="w-6 h-6 rounded-lg bg-[#2774AE] flex items-center justify-center shrink-0">
      <MagnifyingGlass size={11} weight="bold" color="white" />
    </div>
  )
}

function TypingDots() {
  const prefersReduced = useReducedMotion()
  return (
    <div className="flex items-center gap-1 px-3 py-2.5">
      {([0, 1, 2] as const).map((i) => (
        <motion.span
          key={i}
          className="block w-1.5 h-1.5 rounded-full bg-slate-300"
          animate={prefersReduced ? {} : { y: [0, -4, 0] }}
          transition={{ duration: 0.55, repeat: Infinity, delay: i * 0.14, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

function CourseCard({ course }: { course: Course }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] font-bold text-[#2774AE] tracking-widest uppercase">{course.id}</span>
        <span className="text-[10px] text-slate-400">{course.category}</span>
      </div>
      <p className="text-xs font-medium text-slate-800 leading-snug mb-2">{course.name}</p>
      <div className="flex items-center gap-1.5">
        <span className="inline-flex items-center text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-2 py-0.5">
          GPA {course.gpa}
        </span>
        <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 rounded-full px-2 py-0.5">
          <Star size={9} weight="fill" className="text-amber-400" />
          {course.rating} Bruinwalk
        </span>
      </div>
    </div>
  )
}

export function ChatDemo({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('typing')
  const [typedText, setTypedText] = useState('')
  const [visibleCards, setVisibleCards] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const hasUserBubble = phase !== 'typing'
  const hasAssistantReply = ['thinking', 'cards', 'pause', 'resetting'].includes(phase)
  const showDots = phase === 'thinking'
  const showCards = ['cards', 'pause', 'resetting'].includes(phase)
  const isTypingPhase = phase === 'typing'

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: prefersReduced ? 'auto' : 'smooth' })
  }, [hasAssistantReply, visibleCards, prefersReduced])

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    let ticker: ReturnType<typeof setInterval> | null = null

    const after = (fn: () => void, ms: number) => {
      const t = setTimeout(fn, prefersReduced ? 1 : ms)
      timers.push(t)
    }

    switch (phase) {
      case 'typing': {
        setTypedText('')
        if (prefersReduced) {
          setTypedText(QUERY)
          after(() => setPhase('sent'), 800)
          break
        }
        let i = 0
        ticker = setInterval(() => {
          i++
          setTypedText(QUERY.slice(0, i))
          if (i >= QUERY.length) {
            clearInterval(ticker!)
            ticker = null
            after(() => setPhase('sent'), 650)
          }
        }, 52)
        break
      }
      case 'sent':
        after(() => setPhase('thinking'), 280)
        break
      case 'thinking':
        after(() => setPhase('cards'), 1600)
        break
      case 'cards':
        setVisibleCards(0)
        COURSES.forEach((_, i) => after(() => setVisibleCards(i + 1), i * 480 + 80))
        after(() => setPhase('pause'), COURSES.length * 480 + 1000)
        break
      case 'pause':
        after(() => setPhase('resetting'), 3500)
        break
      case 'resetting':
        after(() => {
          setVisibleCards(0)
          setPhase('typing')
        }, 650)
        break
    }

    return () => {
      if (ticker) clearInterval(ticker)
      timers.forEach(clearTimeout)
    }
  }, [phase, prefersReduced])

  const bubble = {
    initial: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit:    prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 },
    transition: { duration: prefersReduced ? 0.01 : 0.2 },
  }

  return (
    <div className={`flex flex-col bg-[#F8F9FB] ${className ?? ''}`}>
      <div className="shrink-0 flex items-center gap-2 px-4 h-11 bg-white border-b border-slate-100">
        <div className="w-5 h-5 rounded-md bg-[#2774AE] flex items-center justify-center">
          <MagnifyingGlass size={10} weight="bold" color="white" />
        </div>
        <span className="text-[13px] font-semibold text-slate-900 tracking-tight">BruinFind</span>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[11px] text-slate-400">Live</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto">
        <div className="px-3 pt-4 pb-2 flex flex-col gap-3">
          <div className="flex items-start gap-2">
            <BotAvatar />
            <div className="bg-white rounded-2xl rounded-tl-sm border border-slate-200 px-3 py-2.5 max-w-[210px]">
              <p className="text-xs text-slate-600 leading-relaxed">
                Tell me what GE you need and I'll find the easiest options from Bruinwalk data.
              </p>
            </div>
          </div>

          <AnimatePresence>
            {hasUserBubble && (
              <motion.div key="user" {...bubble} className="flex justify-end">
                <div className="bg-[#2774AE] text-white rounded-2xl rounded-tr-sm px-3 py-2.5 max-w-[200px]">
                  <p className="text-xs leading-relaxed">{QUERY}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {hasAssistantReply && (
              <motion.div key="reply" {...bubble} className="flex items-start gap-2">
                <BotAvatar />
                <div className="flex flex-col gap-2 flex-1 min-w-0">
                  {showDots && (
                    <div className="bg-white rounded-2xl rounded-tl-sm border border-slate-200 w-fit">
                      <TypingDots />
                    </div>
                  )}
                  {showCards && (
                    <>
                      <div className="bg-white rounded-2xl rounded-tl-sm border border-slate-200 px-3 py-2.5">
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Here are 3 no-lab Life Science GEs, sorted by avg GPA.
                        </p>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {COURSES.slice(0, visibleCards).map((course) => (
                          <motion.div
                            key={course.id}
                            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={prefersReduced ? { duration: 0.01 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <CourseCard course={course} />
                          </motion.div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      <div className="shrink-0 border-t border-slate-100 bg-white px-3 py-2.5">
        <div className={`flex items-center gap-2 rounded-2xl border px-3 py-2 transition-colors duration-200 ${
          isTypingPhase ? 'bg-white border-[#2774AE]/25' : 'bg-slate-50 border-slate-200'
        }`}>
          <p className="flex-1 text-xs text-slate-700 min-h-4 select-none">
            {isTypingPhase ? (
              <>
                {typedText}
                <span className="inline-block w-[1.5px] h-[12px] bg-[#2774AE] ml-px align-middle animate-pulse" />
              </>
            ) : (
              <span className="text-slate-400">Ask about any GE...</span>
            )}
          </p>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
            isTypingPhase && typedText.length > 0 ? 'bg-[#2774AE] text-white' : 'bg-slate-100 text-slate-400'
          }`}>
            <PaperPlaneTilt size={11} weight="fill" />
          </div>
        </div>
      </div>
    </div>
  )
}
