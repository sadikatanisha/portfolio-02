import React, { useState } from 'react'
import {
  Github,
  ArrowRight,
  CheckCircle,
  Search,
  Code2,
  Zap,
  Play,
  Check,
  Circle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const mockStacks = [
  { id: 'react', name: 'React', icon: '⚛️', desc: 'React 18+' },
  { id: 'vue', name: 'Vue', icon: '🟢', desc: 'Vue 3' },
  { id: 'angular', name: 'Angular', icon: '🔴', desc: 'Angular 17+' },
  { id: 'svelte', name: 'Svelte', icon: '🎯', desc: 'Svelte 4' },
]

const mockTargetStacks = [
  { id: 'tanstack', name: 'TanStack Start', icon: '🚀', desc: 'Full-stack React framework' },
  { id: 'nextjs', name: 'Next.js', icon: '▲', desc: 'React framework by Vercel' },
  { id: 'remix', name: 'Remix', icon: '🌀', desc: 'Full-stack web framework' },
]

type Step = 'input' | 'detect' | 'target' | 'migrate'

const STEPS = [
  { id: 'input', label: 'Project Input', icon: Github },
  { id: 'detect', label: 'Stack Detection', icon: Search },
  { id: 'target', label: 'Target Stack', icon: Code2 },
  { id: 'migrate', label: 'Migration', icon: Zap },
] as const

export function Migrater() {
  const [currentStep, setCurrentStep] = useState<Step>('input')
  const [githubUrl, setGithubUrl] = useState('')
  const [selectedStack, setSelectedStack] = useState<string | null>(null)
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setSelectedStack('react')
      setIsAnalyzing(false)
      setCurrentStep('detect')
    }, 1500)
  }

  const handleNext = () => {
    const steps: Step[] = ['input', 'detect', 'target', 'migrate']
    const currentIndex = steps.indexOf(currentStep)
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1])
    }
  }

  const stepIndex = STEPS.findIndex(s => s.id === currentStep)
  const progressPercent = ((stepIndex + 1) / STEPS.length) * 100

  return (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: '#FAFAFA' }}>
      {/* Header with Progress */}
      <div className="bg-white border-b" style={{ borderColor: '#E5E7EB' }}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-semibold text-gray-900">Stack Migration</h1>
            <div className="text-xs text-gray-500">Step {stepIndex + 1} of {STEPS.length}</div>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white border-r" style={{ borderColor: '#E5E7EB' }}>
          <div className="p-4 space-y-2">
            {STEPS.map((step, idx) => {
              const isActive = step.id === currentStep
              const isCompleted = idx < stepIndex
              const Icon = step.icon
              
              return (
                <button
                  key={step.id}
                  onClick={() => idx <= stepIndex && setCurrentStep(step.id as Step)}
                  disabled={idx > stepIndex}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all',
                    isActive && 'bg-blue-50 shadow-sm',
                    !isActive && idx <= stepIndex && 'hover:bg-gray-50',
                    idx > stepIndex && 'opacity-40 cursor-not-allowed'
                  )}
                >
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                    isActive ? 'bg-blue-600 text-white' : isCompleted ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'
                  )}>
                    {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={cn(
                      'text-sm font-medium truncate',
                      isActive ? 'text-blue-700' : isCompleted ? 'text-gray-700' : 'text-gray-500'
                    )}>
                      {step.label}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Info Panel */}
          <div className="p-4 border-t" style={{ borderColor: '#E5E7EB' }}>
            <div className="text-xs text-gray-500 space-y-2">
              <p className="font-medium text-gray-700">About Migrater</p>
              <p className="leading-relaxed">
                Seamlessly migrate between technology stacks with automated detection and code transformation.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-3xl mx-auto">
              {/* Step 1: Project Input */}
              {currentStep === 'input' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Enter Your Project</h2>
                    <p className="text-sm text-gray-600">Paste your GitHub repository URL to begin the migration process</p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm border" style={{ borderColor: '#E5E7EB' }}>
                    <div className="p-6 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          GitHub Repository URL
                        </label>
                        <div className="relative">
                          <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            value={githubUrl}
                            onChange={(e) => setGithubUrl(e.target.value)}
                            placeholder="https://github.com/username/repository"
                            className="w-full pl-11 pr-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            style={{ borderColor: '#D1D5DB' }}
                          />
                        </div>
                      </div>

                      <button
                        onClick={handleAnalyze}
                        disabled={!githubUrl || isAnalyzing}
                        className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-medium flex items-center justify-center gap-2"
                      >
                        {isAnalyzing ? (
                          <>
                            <Circle className="w-4 h-4 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Search className="w-4 h-4" />
                            Analyze Project
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {['Automated Detection', 'Code Transformation', 'Validation'].map((feature) => (
                      <div key={feature} className="text-center p-4 bg-white rounded-lg border" style={{ borderColor: '#E5E7EB' }}>
                        <CheckCircle className="w-5 h-5 text-green-600 mx-auto mb-2" />
                        <p className="text-xs font-medium text-gray-700">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Stack Detection */}
              {currentStep === 'detect' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Detected Stack</h2>
                    <p className="text-sm text-gray-600">We've analyzed your project and detected the following stack</p>
                  </div>

                  {selectedStack && (
                    <div className="bg-white rounded-lg shadow-sm border p-6" style={{ borderColor: '#E5E7EB' }}>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                          {mockStacks.find(s => s.id === selectedStack)?.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {mockStacks.find(s => s.id === selectedStack)?.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {mockStacks.find(s => s.id === selectedStack)?.desc}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-sm font-medium text-gray-700">Or select manually:</p>
                        <div className="grid grid-cols-2 gap-3">
                          {mockStacks.map((stack) => (
                            <button
                              key={stack.id}
                              onClick={() => setSelectedStack(stack.id)}
                              className={cn(
                                'p-3 rounded-lg border text-left transition-all',
                                selectedStack === stack.id
                                  ? 'bg-blue-50 border-blue-300 shadow-sm'
                                  : 'bg-white border-gray-200 hover:border-gray-300'
                              )}
                              style={{ borderColor: selectedStack === stack.id ? '#93C5FD' : '#E5E7EB' }}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{stack.icon}</span>
                                <div>
                                  <div className="text-sm font-medium text-gray-900">{stack.name}</div>
                                  <div className="text-xs text-gray-500">{stack.desc}</div>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Target Stack */}
              {currentStep === 'target' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Choose Target Stack</h2>
                    <p className="text-sm text-gray-600">Select the framework you want to migrate to</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {mockTargetStacks.map((stack) => (
                      <button
                        key={stack.id}
                        onClick={() => setSelectedTarget(stack.id)}
                        className={cn(
                          'p-5 rounded-lg border text-left transition-all',
                          selectedTarget === stack.id
                            ? 'bg-purple-50 border-purple-300 shadow-md'
                            : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            'w-12 h-12 rounded-lg flex items-center justify-center text-2xl',
                            selectedTarget === stack.id ? 'bg-purple-100' : 'bg-gray-50'
                          )}>
                            {stack.icon}
                          </div>
                          <div className="flex-1">
                            <div className="text-base font-semibold text-gray-900">{stack.name}</div>
                            <div className="text-sm text-gray-600">{stack.desc}</div>
                          </div>
                          {selectedTarget === stack.id && (
                            <CheckCircle className="w-6 h-6 text-purple-600" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Migration */}
              {currentStep === 'migrate' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Ready to Migrate</h2>
                    <p className="text-sm text-gray-600">Review your migration plan and start the process</p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm border p-6 space-y-4" style={{ borderColor: '#E5E7EB' }}>
                    <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: '#E5E7EB' }}>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{mockStacks.find(s => s.id === selectedStack)?.icon}</span>
                        <span className="text-sm font-medium text-gray-700">
                          {mockStacks.find(s => s.id === selectedStack)?.name}
                        </span>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{mockTargetStacks.find(s => s.id === selectedTarget)?.icon}</span>
                        <span className="text-sm font-medium text-gray-700">
                          {mockTargetStacks.find(s => s.id === selectedTarget)?.name}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {['Analyze dependencies', 'Generate migration plan', 'Transform code', 'Validate changes'].map((task, idx) => (
                        <div key={task} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <Circle className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{task}</span>
                        </div>
                      ))}
                    </div>

                    <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center justify-center gap-2">
                      <Play className="w-4 h-4" />
                      Start Migration
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="border-t bg-white px-6 py-4 flex items-center justify-between" style={{ borderColor: '#E5E7EB' }}>
            <button
              onClick={() => {
                const steps: Step[] = ['input', 'detect', 'target', 'migrate']
                const currentIndex = steps.indexOf(currentStep)
                if (currentIndex > 0) setCurrentStep(steps[currentIndex - 1])
              }}
              disabled={stepIndex === 0}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={
                (currentStep === 'input' && !selectedStack) ||
                (currentStep === 'detect' && !selectedStack) ||
                (currentStep === 'target' && !selectedTarget) ||
                currentStep === 'migrate'
              }
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-medium"
            >
              {currentStep === 'migrate' ? 'Complete' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
