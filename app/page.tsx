import { ChatDemo } from './components/ChatDemo'
import { AnimateIn } from './components/AnimateIn'
import {
  MagnifyingGlassIcon as MagnifyingGlass,
  ArrowRightIcon as ArrowRight,
  ChatCircleIcon as ChatCircle,
  BrainIcon as Brain,
  CheckCircleIcon as CheckCircle,
  ChartBarIcon as ChartBar,
  FunnelIcon as Funnel,
  ArrowsDownUpIcon as ArrowsDownUp,
  SparkleIcon as Sparkle,
} from '@phosphor-icons/react/dist/ssr'

const STEPS = [
  {
    icon: ChatCircle,
    title: 'Describe your need',
    body: 'Type your GE category into the chat. Mention preferences like no labs or small class sizes.',
  },
  {
    icon: Brain,
    title: 'We rank by ease',
    body: 'Grade distributions and Bruinwalk ratings are combined and sorted automatically.',
  },
  {
    icon: CheckCircle,
    title: 'Register confidently',
    body: 'Pick from your ranked shortlist knowing exactly what workload and grading to expect.',
  },
]

const STATS = [
  { value: '8,400+', label: 'courses indexed' },
  { value: '12',     label: 'GE categories' },
  { value: 'Every quarter', label: 'data freshness' },
  { value: 'Free',   label: 'while in beta' },
]

export default function Home() {
  return (
    <div className="bg-white">

      {/* Nav */}
      <nav className="sticky top-0 z-10 flex items-center justify-between h-14 px-6 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#2774AE] flex items-center justify-center">
            <MagnifyingGlass size={14} weight="bold" color="white" />
          </div>
          <span className="text-[15px] font-semibold text-slate-900 tracking-tight">BruinFind</span>
        </div>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 bg-[#2774AE] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#1f65a0] active:scale-[0.98] transition-all"
        >
          Get started free
        </a>
      </nav>

      {/* Hero */}
      <section className="min-h-[calc(100dvh-56px)] flex items-center border-b border-slate-100">
        <div className="max-w-7xl mx-auto w-full px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left */}
          <div className="flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2774AE] bg-[#EEF5FD] px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2774AE]" />
              Bruinwalk-powered
            </span>

            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-slate-900">
              Find your<br />
              easiest GEs.<br />
              <span className="text-[#2774AE]">Finally.</span>
            </h1>

            <p className="text-[17px] text-slate-500 leading-relaxed max-w-sm">
              BruinFind ranks UCLA courses by avg GPA and Bruinwalk ratings so you fill requirements without the pain.
            </p>

            <div className="flex items-center gap-4 flex-wrap">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-[#2774AE] text-white text-sm font-semibold px-6 py-3.5 rounded-full hover:bg-[#1f65a0] active:scale-[0.98] transition-all"
              >
                Get started free
                <ArrowRight size={15} weight="bold" />
              </a>
              <a
                href="#how"
                className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
              >
                See how it works
              </a>
            </div>
          </div>

          {/* Right: chat demo */}
          <div className="h-[500px] rounded-2xl overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/80">
            <ChatDemo className="h-full" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-100 py-10 bg-[#F8F9FB]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.value} className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-[#2774AE]">{s.value}</span>
                <span className="text-sm text-slate-500">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6">
          <AnimateIn>
            <span className="text-xs font-bold text-[#2774AE] tracking-widest uppercase">
              How it works
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mt-3 leading-tight">
              From requirement<br className="hidden md:block" /> to shortlist in minutes.
            </h2>
          </AnimateIn>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {STEPS.map((step, i) => (
              <AnimateIn key={step.title} delay={i * 0.08}>
                <div className="flex flex-col gap-5">
                  <div className="w-12 h-12 rounded-xl bg-[#EEF5FD] flex items-center justify-center text-[#2774AE]">
                    <step.icon size={26} weight="duotone" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{step.body}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Features bento */}
      <section className="py-24 border-b border-slate-100 bg-[#F8F9FB]">
        <div className="max-w-4xl mx-auto px-6">
          <AnimateIn>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-2 leading-tight">
              Built on real data.
            </h2>
            <p className="text-base text-slate-500 mb-12 max-w-sm">
              Everything BruinFind shows comes directly from Bruinwalk grade records and student reviews.
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <AnimateIn delay={0} className="md:col-span-2">
              <div className="rounded-2xl bg-[#EEF5FD] p-8 h-full min-h-[200px]">
                <div className="text-[#2774AE] mb-5">
                  <ChartBar size={36} weight="duotone" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Real grade distributions</h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
                  Actual grade data from Bruinwalk across every quarter on record. Not estimates.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.07}>
              <div className="rounded-2xl bg-emerald-50 p-8 h-full min-h-[200px]">
                <div className="text-emerald-600 mb-5">
                  <Funnel size={36} weight="duotone" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">12 GE categories</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Social Analysis, Life Science, Arts, Writing II, and more.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.1}>
              <div className="rounded-2xl bg-amber-50 p-8 h-full min-h-[200px]">
                <div className="text-amber-600 mb-5">
                  <ArrowsDownUp size={36} weight="duotone" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">GPA-first ranking</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Sorted by avg GPA and weighted with Bruinwalk student ratings.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.17} className="md:col-span-2">
              <div className="rounded-2xl bg-[#1d4170] p-8 h-full min-h-[200px]">
                <div className="text-blue-300 mb-5">
                  <Sparkle size={36} weight="duotone" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Free while in beta</h3>
                <p className="text-sm text-blue-200 leading-relaxed max-w-xs">
                  No account needed. No paywall. BruinFind is completely free to use while we build it out.
                </p>
              </div>
            </AnimateIn>

          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28">
        <AnimateIn>
          <div className="max-w-xl mx-auto px-6 text-center flex flex-col items-center gap-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              Spend less time<br />picking GEs.
            </h2>
            <p className="text-base text-slate-500 leading-relaxed max-w-xs">
              BruinFind does the research so you can focus on classes that actually matter to you.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-[#2774AE] text-white text-sm font-semibold px-8 py-4 rounded-full hover:bg-[#1f65a0] active:scale-[0.98] transition-all"
            >
              Get started free
              <ArrowRight size={15} weight="bold" />
            </a>
          </div>
        </AnimateIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-7 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#2774AE] flex items-center justify-center">
              <MagnifyingGlass size={11} weight="bold" color="white" />
            </div>
            <span className="text-sm font-semibold text-slate-700">BruinFind</span>
          </div>
          <p className="text-xs text-slate-400">
            Built by UCLA students. Data sourced from Bruinwalk. Not affiliated with UCLA.
          </p>
        </div>
      </footer>

    </div>
  )
}
