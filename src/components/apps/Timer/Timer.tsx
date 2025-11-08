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
  const [state] = useAtom(timerStateAtom)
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
        return 'bg-red-500'
      case 'break':
        return 'bg-green-500'
      case 'longBreak':
        return 'bg-blue-500'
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
                ? 'bg-green-700 text-white shadow-lg'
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
                ? 'bg-green-500 text-white shadow-lg'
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
                ? 'bg-blue-500 text-white shadow-lg'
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
              stroke={state.mode === 'work' ? '#ef4444' : state.mode === 'break' ? '#10b981' : '#3b82f6'}
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 140}`}
              strokeDashoffset={`${2 * Math.PI * 140 * (1 - progress / 100)}`}
              className="transition-all duration-1000"
            />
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
              getModeColor(state.mode)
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
                    ? 'bg-red-500'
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
