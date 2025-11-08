import React, { useEffect } from 'react'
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

export const Timer: React.FC = () => {
  const [state, setState] = useAtom(timerStateAtom)
  const settings = useAtomValue(timerSettingsAtom)
  const startTimer = useSetAtom(startTimerAtom)
  const pauseTimer = useSetAtom(pauseTimerAtom)
  const resetTimer = useSetAtom(resetTimerAtom)
  const tick = useSetAtom(tickTimerAtom)
  const switchMode = useSetAtom(switchModeAtom)

  // Timer tick effect
  useEffect(() => {
    if (!state.isRunning) return

    const interval = setInterval(() => {
      tick()
    }, 1000)

    return () => clearInterval(interval)
  }, [state.isRunning, tick])

  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // Calculate progress percentage
  const getMaxTime = (mode: TimerMode): number => {
    switch (mode) {
      case 'work':
        return settings.workDuration * 60
      case 'break':
        return settings.breakDuration * 60
      case 'longBreak':
        return settings.longBreakDuration * 60
    }
  }

  const maxTime = getMaxTime(state.mode)
  const progress = ((maxTime - state.timeLeft) / maxTime) * 100

  const getModeLabel = (mode: TimerMode): string => {
    switch (mode) {
      case 'work':
        return 'Work Session'
      case 'break':
        return 'Short Break'
      case 'longBreak':
        return 'Long Break'
    }
  }

  const getModeColor = (mode: TimerMode): string => {
    switch (mode) {
      case 'work':
        return 'from-red-500 to-orange-500'
      case 'break':
        return 'from-green-500 to-teal-500'
      case 'longBreak':
        return 'from-blue-500 to-purple-500'
    }
  }

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Mode Switcher */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => switchMode('work')}
            className={cn(
              'px-4 py-2 rounded-lg font-medium transition-all',
              state.mode === 'work'
                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            )}
          >
            Work
          </button>
          <button
            onClick={() => switchMode('break')}
            className={cn(
              'px-4 py-2 rounded-lg font-medium transition-all',
              state.mode === 'break'
                ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            )}
          >
            Short Break
          </button>
          <button
            onClick={() => switchMode('longBreak')}
            className={cn(
              'px-4 py-2 rounded-lg font-medium transition-all',
              state.mode === 'longBreak'
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            )}
          >
            Long Break
          </button>
        </div>

        {/* Timer Display */}
        <div className="relative mb-8">
          {/* Circular Progress */}
          <svg className="w-80 h-80 transform -rotate-90">
            <circle
              cx="160"
              cy="160"
              r="140"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-gray-200"
            />
            <circle
              cx="160"
              cy="160"
              r="140"
              stroke="url(#gradient)"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 140}`}
              strokeDashoffset={`${2 * Math.PI * 140 * (1 - progress / 100)}`}
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop
                  offset="0%"
                  stopColor={state.mode === 'work' ? '#ef4444' : state.mode === 'break' ? '#10b981' : '#3b82f6'}
                />
                <stop
                  offset="100%"
                  stopColor={state.mode === 'work' ? '#f97316' : state.mode === 'break' ? '#14b8a6' : '#8b5cf6'}
                />
              </linearGradient>
            </defs>
          </svg>

          {/* Time Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-7xl font-bold text-gray-900 mb-2">
              {formatTime(state.timeLeft)}
            </div>
            <div className="text-xl text-gray-600 font-medium">
              {getModeLabel(state.mode)}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => (state.isRunning ? pauseTimer() : startTimer())}
            className={cn(
              'w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg transition-all hover:scale-105',
              `bg-gradient-to-r ${getModeColor(state.mode)}`
            )}
          >
            {state.isRunning ? (
              <Pause className="w-8 h-8" />
            ) : (
              <Play className="w-8 h-8 ml-1" />
            )}
          </button>
          <button
            onClick={resetTimer}
            className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all hover:scale-105"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>

        {/* Session Counter */}
        <div className="mt-8 text-center">
          <div className="text-sm text-gray-600 mb-2">Completed Sessions</div>
          <div className="flex items-center gap-2">
            {Array.from({ length: settings.sessionsUntilLongBreak }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-3 h-3 rounded-full transition-colors',
                  i < state.completedSessions % settings.sessionsUntilLongBreak
                    ? 'bg-gradient-to-r from-red-500 to-orange-500'
                    : 'bg-gray-300'
                )}
              />
            ))}
          </div>
          <div className="text-xs text-gray-500 mt-2">
            {state.completedSessions} total sessions
          </div>
        </div>
      </div>
    </div>
  )
}
