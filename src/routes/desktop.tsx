import React, { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { FileText, Settings as SettingsIcon, Clock, Music } from 'lucide-react'
import { MenuBar } from '../components/os/MenuBar'
import { DesktopIcon } from '../components/os/DesktopIcon'
import { Window } from '../components/os/Window'
import { useWindows } from '../contexts/WindowContext'
import { Notepad } from '../components/apps/Notepad'
import { Settings } from '../components/apps/Settings'

export const Route = createFileRoute('/desktop')({
  component: Desktop,
})

function Desktop() {
  const { windows, openWindow, registerWindow } = useWindows()

  useEffect(() => {
    // Register available applications
    registerWindow({
      id: 'notepad',
      title: 'Notepad',
      icon: 'FileText',
      component: Notepad,
      defaultSize: { width: 700, height: 500 },
      defaultPosition: { x: 100, y: 100 },
    })

    registerWindow({
      id: 'settings',
      title: 'Settings',
      icon: 'Settings',
      component: Settings,
      defaultSize: { width: 600, height: 450 },
      defaultPosition: { x: 200, y: 150 },
    })
  }, [registerWindow])

  const desktopApps = [
    { id: 'notepad', icon: FileText, label: 'Notepad' },
    { id: 'settings', icon: SettingsIcon, label: 'Settings' },
  ]

  return (
    <div className="relative w-full h-screen overflow-hidden bg-white">
      {/* Menu Bar */}
      <MenuBar />

      {/* Desktop Icons */}
      <div className="absolute top-20 right-6 flex flex-col gap-4">
        {desktopApps.map((app) => (
          <DesktopIcon
            key={app.id}
            icon={app.icon}
            label={app.label}
            onClick={() => openWindow(app.id)}
          />
        ))}
      </div>

      {/* Windows */}
      {windows
        .filter((w) => w.isOpen && !w.isMinimized)
        .map((window) => (
          <Window
            key={window.id}
            id={window.id}
            title={window.title}
            position={window.position}
            size={window.size}
            zIndex={window.zIndex}
          >
            <window.component />
          </Window>
        ))}
    </div>
  )
}