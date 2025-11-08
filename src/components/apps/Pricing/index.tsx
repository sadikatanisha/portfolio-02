import React from 'react'

export function Pricing() {
  return (
    <div className="w-full h-full overflow-auto bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Pricing</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h2 className="text-2xl font-semibold text-white mb-4">Basic</h2>
            <p className="text-gray-400">Basic plan details</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h2 className="text-2xl font-semibold text-white mb-4">Pro</h2>
            <p className="text-gray-400">Pro plan details</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h2 className="text-2xl font-semibold text-white mb-4">Enterprise</h2>
            <p className="text-gray-400">Enterprise plan details</p>
          </div>
        </div>
      </div>
    </div>
  )
}

