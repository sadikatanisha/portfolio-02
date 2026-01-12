import { useEffect } from 'react'
import { createFileRoute, Outlet } from '@tanstack/react-router'

import { MenuBar } from '@/components/os/MenuBar'
import { DesktopIcon } from '@/components/os/DesktopIcon'
import { Window } from '@/components/os/Window'
import { useWindows } from '@/contexts/WindowContext'
import { Notepad } from '@/components/apps/Notepad'
import { Settings } from '@/components/apps/Settings'
import { TodoList } from '@/components/apps/TodoList'
import { Timer } from '@/components/apps/Timer'
import { Projects } from '@/components/apps/Projects'
import { Resume } from '@/components/apps/Resume'

export const Route = createFileRoute('/desktop')({
  component: Desktop,
})

export default function Desktop() {
  const { windows, openWindow, registerWindow } = useWindows()

  useEffect(() => {
    // Register available applications
    registerWindow({
      id: 'notepad',
      title: 'Notepad',
      icon: '/icons/pencil.png',
      component: Notepad,
      defaultSize: { width: 700, height: 500 },
      defaultPosition: { x: 100, y: 100 },
    })

    registerWindow({
      id: 'todolist',
      title: 'Todo List',
      icon: '/icons/check-list.png',
      component: TodoList,
      defaultSize: { width: 500, height: 600 },
      defaultPosition: { x: 150, y: 120 },
    })

    registerWindow({
      id: 'timer',
      title: 'Work Timer',
      icon: '/icons/clock.png',
      component: Timer,
      defaultSize: { width: 550, height: 650 },
      defaultPosition: { x: 200, y: 100 },
    })

    registerWindow({
      id: 'settings',
      title: 'Settings',
      icon: '/icons/gear.png',
      component: Settings,
      defaultSize: { width: 600, height: 450 },
      defaultPosition: { x: 250, y: 150 },
    })

    // Register route-based windows
    registerWindow({
      id: 'projects',
      title: 'Projects',
      icon: '/icons/folder.png',
      component: Projects,
      defaultSize: { width: 1000, height: 700 },
      defaultPosition: { x: 50, y: 30 },
    })
    registerWindow({
      id: 'about-me',
      title: 'About Me',
      icon: '/icons/about-me.png',
      component: Projects,
      defaultSize: { width: 1000, height: 700 },
      defaultPosition: { x: 50, y: 70 },
    })

    registerWindow({
      id: 'resume',
      title: 'Resume',
      icon: '/icons/tag.png',
      component: Resume,
      defaultSize: { width: 900, height: 700 },
      defaultPosition: { x: 200, y: 120 },
    })
  }, [registerWindow])

  const desktopApps = [
    { id: 'notepad', icon: '/icons/pencil.png', label: 'Notepad' },
    { id: 'todolist', icon: '/icons/check-list.png', label: 'Todo List' },
    { id: 'timer', icon: '/icons/clock.png', label: 'Work Timer' },
    { id: 'settings', icon: '/icons/gear.png', label: 'Settings' },
  ]

  // Route-based apps (left side)
  const routeApps = [
    { 
      id: 'projects', 
      icon: '/icons/folder.png', 
      label: 'Projects',
      route: '/desktop/projects'
    },
    { 
      id: 'resume', 
      icon: '/icons/file.png', 
      label: 'Resume',
      route: '/desktop/resume'
    },
  ]

  const handleRouteAppClick = (appId: string) => {
    openWindow(appId)
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[url('/background/desktop_bg.png')] bg-cover bg-no-repeat bg-position-[0px_48px]">
      {/* Menu Bar */}
      <MenuBar />

      {/* Desktop Icons - Left Side (Route-based) */}
      <div className="absolute top-20 left-6 flex flex-col gap-4">
        {routeApps.map((app) => (
          <DesktopIcon
            key={app.id}
            icon={app.icon}
            label={app.label}
            onClick={() => handleRouteAppClick(app.id)}
          />
        ))}
      </div>

      {/* Desktop Icons - Right Side (App-based) */}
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

      {/* Render nested routes */}
      <Outlet />
    </div>
  )
}
