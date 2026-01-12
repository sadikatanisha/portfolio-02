import { useState } from 'react'
import { 
  Folder, 
  LayoutGrid, 
  Globe, 
  Palette, 
  ExternalLink, 
  Github,
  Clock,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronLeft,
  ChevronRight,
  Calendar
} from 'lucide-react'
import { cn } from '@/lib/utils'

type Category = 'all' | 'websites' | 'ui-ux'

interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  category: 'websites' | 'ui-ux'
  tags: string[]
  image?: string
  link?: string
  github?: string
  date: string
  role?: string
}

const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description: 'A full-featured online store with cart functionality, payment processing, and admin dashboard.',
    longDescription: 'Built a comprehensive e-commerce solution focusing on performance and scalability. The platform handles complex inventory management, real-time order tracking, and secure payment processing via Stripe. Implemented a custom admin dashboard for store management.',
    category: 'websites',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind', 'PostgreSQL'],
    date: '2024',
    role: 'Full Stack Developer',
    github: 'https://github.com',
    link: 'https://example.com'
  },
  {
    id: '2',
    title: 'Banking App Redesign',
    description: 'Modern and intuitive mobile banking interface focused on user experience and accessibility.',
    longDescription: 'Redesigned the core banking experience to improve user retention and accessibility. Conducted user research to identify pain points in the existing flow and created high-fidelity prototypes demonstrating a streamlined transaction process.',
    category: 'ui-ux',
    tags: ['Figma', 'Prototyping', 'Mobile Design', 'User Research'],
    date: '2023',
    role: 'Lead Designer',
    link: 'https://figma.com'
  },
  {
    id: '3',
    title: 'Task Management Tool',
    description: 'Real-time collaboration tool for teams to track projects and tasks effectively.',
    longDescription: 'Developed a real-time project management tool using WebSockets for instant updates. Features include drag-and-drop kanban boards, team chat, and detailed productivity analytics.',
    category: 'websites',
    tags: ['React', 'Firebase', 'Redux', 'WebSockets'],
    date: '2024',
    role: 'Frontend Developer',
    github: 'https://github.com',
    link: 'https://example.com'
  },
  {
    id: '4',
    title: 'Travel Dashboard',
    description: 'Analytics dashboard for a travel agency visualizing booking trends and customer data.',
    longDescription: 'Created an interactive data visualization dashboard for travel metrics. Utilized D3.js and Recharts to present complex booking data in an digestible format, helping stakeholders make data-driven decisions.',
    category: 'ui-ux',
    tags: ['Figma', 'Data Viz', 'Dashboard', 'Interaction Design'],
    date: '2023',
    role: 'UI Designer',
    link: 'https://figma.com'
  },
  {
    id: '5',
    title: 'Portfolio v1',
    description: 'My first portfolio website built with vanilla JavaScript and CSS.',
    longDescription: 'The humble beginnings. A static portfolio site built to master the fundamentals of web development without relying on frameworks. Features custom CSS animations and a fully responsive layout.',
    category: 'websites',
    tags: ['HTML/CSS', 'JavaScript', 'Responsive Design'],
    date: '2022',
    role: 'Developer',
    github: 'https://github.com',
  }
]

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  // Initialize based on screen width (default closed on mobile)
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => typeof window !== 'undefined' ? window.innerWidth >= 768 : true)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category)
    setSelectedProject(null)
    // Close sidebar on mobile when selection is made
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false)
    }
  }

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
  }

  const filteredProjects = PROJECTS.filter(project => {
    const matchesCategory = activeCategory === 'all' || project.category === activeCategory
    return matchesCategory
  })

  return (
    <div className="flex h-full w-full bg-white text-slate-800 font-sans select-none relative overflow-hidden">
      {/* Sidebar */}
      <div className={cn(
        "bg-slate-50/80 border-r border-slate-200 flex flex-col shrink-0 backdrop-blur-sm transition-all duration-300 ease-in-out absolute md:relative h-full z-30 md:z-0",
        isSidebarOpen ? "w-64 translate-x-0 shadow-xl md:shadow-none" : "w-0 -translate-x-full md:translate-x-0 md:w-0 md:border-none overflow-hidden"
      )}>
        <div className="p-4 min-w-[16rem]">
          <div className="flex items-center justify-between mb-2 px-2">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Favorites</div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden p-1 hover:bg-slate-200/50 rounded-md text-slate-400 hover:text-slate-600"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>
          <SidebarItem 
            icon={LayoutGrid} 
            label="All Projects" 
            isActive={activeCategory === 'all' && !selectedProject} 
            onClick={() => handleCategoryChange('all')} 
          />
          <SidebarItem 
            icon={Globe} 
            label="Websites" 
            isActive={activeCategory === 'websites' && !selectedProject} 
            onClick={() => handleCategoryChange('websites')} 
          />
          <SidebarItem 
            icon={Palette} 
            label="UI/UX Designs" 
            isActive={activeCategory === 'ui-ux' && !selectedProject} 
            onClick={() => handleCategoryChange('ui-ux')} 
          />
        </div>
        
        <div className="mt-auto p-4 border-t border-slate-200 min-w-[16rem]">
          <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-slate-500">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            {filteredProjects.length} items
          </div>
        </div>
      </div>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="md:hidden absolute inset-0 bg-black/20 z-20 backdrop-blur-[1px] transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Toolbar */}
        <div className="h-14 border-b border-slate-200 flex items-center px-4 gap-4 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2 text-slate-500">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className={cn(
                "p-1.5 hover:bg-slate-100 rounded-md transition-colors mr-2",
                isSidebarOpen ? "text-blue-600 bg-blue-50" : "text-slate-500"
              )}
              title={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
            >
              {isSidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            
            {/* Navigation Buttons */}
            <div className="flex items-center gap-1">
              <button 
                onClick={() => setSelectedProject(null)}
                disabled={!selectedProject}
                className="p-1.5 hover:bg-slate-100 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                disabled
                className="p-1.5 hover:bg-slate-100 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent hidden sm:block"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Breadcrumbs */}
          <div className="flex-1 font-semibold text-sm text-slate-700 flex items-center gap-2 overflow-hidden">
            <Folder className="w-4 h-4 text-blue-500 fill-blue-500/20 shrink-0" />
            <span className="whitespace-nowrap cursor-pointer hover:text-blue-600 transition-colors" onClick={() => setSelectedProject(null)}>
              Projects
            </span>
            <span className="text-slate-300 shrink-0">/</span>
            <span className={cn(
              "whitespace-nowrap capitalize",
              selectedProject ? "cursor-pointer hover:text-blue-600 transition-colors" : ""
            )} onClick={() => selectedProject && handleCategoryChange(activeCategory)}>
              {activeCategory === 'ui-ux' ? 'UI/UX Designs' : activeCategory}
            </span>
            {selectedProject && (
              <>
                <span className="text-slate-300 shrink-0">/</span>
                <span className="truncate text-slate-900">{selectedProject.title}</span>
              </>
            )}
          </div>
        </div>

        {/* Grid or Details */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
          {selectedProject ? (
            <ProjectDetails project={selectedProject} />
          ) : (
            <>
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProjects.map((project) => (
                    <ProjectCard 
                      key={project.id} 
                      project={project} 
                      onClick={() => handleProjectClick(project)}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                  <Folder className="w-16 h-16 mb-4 text-slate-200" />
                  <p className="text-lg font-medium">No projects found</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function SidebarItem({ icon: Icon, label, isActive, onClick }: { icon: any, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors mb-1",
        isActive 
          ? "bg-blue-500 text-white shadow-sm" 
          : "text-slate-600 hover:bg-slate-200/60"
      )}
    >
      <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-slate-500")} />
      {label}
    </button>
  )
}

function ProjectCard({ project, onClick }: { project: Project, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200 flex flex-col overflow-hidden h-full text-left w-full focus:outline-none focus:ring-2 focus:ring-blue-500/20"
    >
      {/* Preview Area (Mock) */}
      <div className="h-40 bg-slate-100 border-b border-slate-100 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-50 transition-colors w-full">
        {project.image ? (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <div className={cn(
            "w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-sm",
            project.category === 'websites' ? "bg-blue-100 text-blue-600" : "bg-purple-100 text-purple-600"
          )}>
            {project.category === 'websites' ? <Globe className="w-7 h-7" /> : <Palette className="w-7 h-7" />}
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1 w-full">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors line-clamp-1">
            {project.title}
          </h3>
        </div>
        
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
          {project.description}
        </p>

        <div className="flex items-center justify-between text-xs text-slate-400 mt-auto pt-3 border-t border-slate-100 w-full">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{project.date}</span>
          </div>
          <div className="flex gap-1.5">
            {project.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                {tag}
              </span>
            ))}
            {project.tags.length > 2 && (
              <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                +{project.tags.length - 2}
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  )
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header / Banner */}
        <div className="h-48 md:h-64 lg:h-80 bg-slate-100 relative flex items-center justify-center border-b border-slate-100">
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <div className={cn(
              "w-24 h-24 rounded-2xl flex items-center justify-center shadow-sm",
              project.category === 'websites' ? "bg-blue-100 text-blue-600" : "bg-purple-100 text-purple-600"
            )}>
              {project.category === 'websites' ? <Globe className="w-12 h-12" /> : <Palette className="w-12 h-12" />}
            </div>
          )}
        </div>

        <div className="p-6 md:p-10">
          {/* Title & Metadata */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
            <div className="space-y-4 flex-1">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">{project.title}</h1>
                <div className="flex flex-wrap gap-2">
                  <span className={cn(
                    "px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide",
                    project.category === 'websites' ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"
                  )}>
                    {project.category === 'ui-ux' ? 'UI/UX Design' : 'Website'}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {project.date}
                  </span>
                  {project.role && (
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                      Role: {project.role}
                    </span>
                  )}
                </div>
              </div>
              
              <p className="text-lg text-slate-600 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 shrink-0">
              {project.link && (
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm shadow-blue-200"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Site
                </a>
              )}
              {project.github && (
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  Source
                </a>
              )}
            </div>
          </div>

          <div className="h-px w-full bg-slate-100 my-8" />

          {/* Content */}
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div className="md:col-span-2 space-y-6">
              <section>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Overview</h3>
                <p className="text-slate-600 leading-relaxed">
                  {project.longDescription || project.description}
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {[
                    'Responsive and mobile-first design',
                    'Optimized performance and SEO',
                    'Accessible UI components (WCAG 2.1)',
                    'Modern tech stack integration'
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="space-y-6">
              <section>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-sm text-slate-600 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
