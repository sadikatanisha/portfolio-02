import React, { useEffect, useMemo } from 'react'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import {
  timerStateAtom,
  timerSettingsAtom,
  startTimerAtom,
  pauseTimerAtom,
  resetTimerAtom,
  tickTimerAtom,
  switchModeAtom,
  type TimerMode,
} from '@/atoms/timer'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

const MODES = {
  work: { label: 'Work', fullLabel: 'Work Session', color: '#7FA383' },
  break: { label: 'Short Break', fullLabel: 'Short Break', color: '#E8D4A2' },
  longBreak: { label: 'Long Break', fullLabel: 'Long Break', color: '#96A9B0' }
} as const

export const Timer: React.FC = () => {
  const [state] = useAtom(timerStateAtom)
  const settings = useAtomValue(timerSettingsAtom)
  const startTimer = useSetAtom(startTimerAtom)
  const pauseTimer = useSetAtom(pauseTimerAtom)
  const resetTimer = useSetAtom(resetTimerAtom)
  const tick = useSetAtom(tickTimerAtom)
  const switchMode = useSetAtom(switchModeAtom)

  useEffect(() => {
    if (!state.isRunning) return
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [state.isRunning, tick])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const durations = useMemo(
    () => ({
      work: settings.workDuration,
      break: settings.breakDuration,
      longBreak: settings.longBreakDuration,
    }),
    [settings.workDuration, settings.breakDuration, settings.longBreakDuration]
  )
  const maxTime = durations[state.mode] * 60
  const progress = ((maxTime - state.timeLeft) / maxTime) * 100
  const currentMode = MODES[state.mode]

  return (
    <div className="w-full h-full flex flex-col bg-grey-50">
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {/* Mode Switcher */}
        <div className="flex gap-2 mb-4">
          {(Object.entries(MODES) as [TimerMode, typeof MODES[TimerMode]][]).map(([mode, config]) => (
            <button
              key={mode}
              onClick={() => switchMode(mode)}
              style={{ backgroundColor: state.mode === mode ? config.color : '#D4CFC0' }}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-all border-2 border-black',
                state.mode === mode ? 'text-black shadow-md' : 'text-slate-800'
              )}
            >
              {config.label}
            </button>
          ))}
        </div>

        {/* Timer Display */}
        <div className="relative mb-4">
          <svg className="w-56 h-56 transform -rotate-90">
            <circle cx="112" cy="112" r="100" stroke="#1a1a1a" strokeWidth="2" fill="#E8E4D8" />
            <circle cx="112" cy="112" r="100" stroke="#C4BFB0" strokeWidth="8" fill="none" />
            <circle
              cx="112" cy="112" r="100"
              stroke={currentMode.color}
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 100}`}
              strokeDashoffset={`${2 * Math.PI * 100 * (1 - progress / 100)}`}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-5xl font-bold text-black">{formatTime(state.timeLeft)}</div>
            <div className="text-sm text-slate-700 font-medium mt-1">{currentMode.fullLabel}</div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => (state.isRunning ? pauseTimer() : startTimer())}
            style={{ backgroundColor: currentMode.color }}
            className="w-12 h-12 rounded-full flex items-center justify-center text-black shadow-lg transition-all hover:scale-105 border-2 border-black"
          >
            {state.isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>
          <button
            onClick={resetTimer}

            className="w-12 h-12 rounded-full flex items-center justify-center text-black hover:opacity-80 transition-all hover:scale-105 border-2 border-black"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Session Counter */}
        <div className="text-center">
          <div className="text-xs text-slate-700 mb-1.5 font-medium">Sessions</div>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: settings.sessionsUntilLongBreak }).map((_, i) => (
              <div
                key={i}
                style={{ backgroundColor: i < state.completedSessions % settings.sessionsUntilLongBreak ? '#7FA383' : '#D4CFC0' }}
                className="w-2.5 h-2.5 rounded-full transition-colors border border-black"
              />
            ))}
          </div>
          <div className="text-xs text-slate-600 mt-1">{state.completedSessions} total</div>
        </div>
      </div>
    </div>
  )
}
