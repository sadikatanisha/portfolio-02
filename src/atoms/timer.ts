import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

export type TimerMode = 'work' | 'break' | 'longBreak'

export interface TimerSettings {
  workDuration: number // in minutes
  breakDuration: number // in minutes
  longBreakDuration: number // in minutes
  sessionsUntilLongBreak: number
}

export interface TimerState {
  mode: TimerMode
  timeLeft: number // in seconds
  isRunning: boolean
  completedSessions: number
}

const DEFAULT_SETTINGS: TimerSettings = {
  workDuration: 25,
  breakDuration: 5,
  longBreakDuration: 15,
  sessionsUntilLongBreak: 4,
}

const STORAGE_KEY = 'timer-settings'

export const timerSettingsAtom = atomWithStorage<TimerSettings>(
  STORAGE_KEY,
  DEFAULT_SETTINGS
)

export const timerStateAtom = atom<TimerState>({
  mode: 'work',
  timeLeft: DEFAULT_SETTINGS.workDuration * 60,
  isRunning: false,
  completedSessions: 0,
})

export const startTimerAtom = atom(
  null,
  (get, set) => {
    const state = get(timerStateAtom)
    set(timerStateAtom, { ...state, isRunning: true })
  }
)

export const pauseTimerAtom = atom(
  null,
  (get, set) => {
    const state = get(timerStateAtom)
    set(timerStateAtom, { ...state, isRunning: false })
  }
)

export const resetTimerAtom = atom(
  null,
  (get, set) => {
    const state = get(timerStateAtom)
    const settings = get(timerSettingsAtom)
    
    let newTimeLeft: number
    switch (state.mode) {
      case 'work':
        newTimeLeft = settings.workDuration * 60
        break
      case 'break':
        newTimeLeft = settings.breakDuration * 60
        break
      case 'longBreak':
        newTimeLeft = settings.longBreakDuration * 60
        break
    }
    
    set(timerStateAtom, {
      ...state,
      timeLeft: newTimeLeft,
      isRunning: false,
    })
  }
)

export const tickTimerAtom = atom(
  null,
  (get, set) => {
    const state = get(timerStateAtom)
    const settings = get(timerSettingsAtom)
    
    if (!state.isRunning || state.timeLeft <= 0) return
    
    const newTimeLeft = state.timeLeft - 1
    
    if (newTimeLeft <= 0) {
      // Timer completed
      let newMode: TimerMode = state.mode
      let newCompletedSessions = state.completedSessions
      let nextTimeLeft: number
      
      if (state.mode === 'work') {
        newCompletedSessions += 1
        
        if (newCompletedSessions % settings.sessionsUntilLongBreak === 0) {
          newMode = 'longBreak'
          nextTimeLeft = settings.longBreakDuration * 60
        } else {
          newMode = 'break'
          nextTimeLeft = settings.breakDuration * 60
        }
      } else {
        newMode = 'work'
        nextTimeLeft = settings.workDuration * 60
      }
      
      set(timerStateAtom, {
        mode: newMode,
        timeLeft: nextTimeLeft,
        isRunning: false,
        completedSessions: newCompletedSessions,
      })
    } else {
      set(timerStateAtom, { ...state, timeLeft: newTimeLeft })
    }
  }
)

export const switchModeAtom = atom(
  null,
  (get, set, mode: TimerMode) => {
    const settings = get(timerSettingsAtom)
    const state = get(timerStateAtom)
    
    let newTimeLeft: number
    switch (mode) {
      case 'work':
        newTimeLeft = settings.workDuration * 60
        break
      case 'break':
        newTimeLeft = settings.breakDuration * 60
        break
      case 'longBreak':
        newTimeLeft = settings.longBreakDuration * 60
        break
    }
    
    set(timerStateAtom, {
      ...state,
      mode,
      timeLeft: newTimeLeft,
      isRunning: false,
    })
  }
)
