import React from 'react'

export function Migrater() {
  return (
    <div className="w-full h-full overflow-auto bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Migrater</h1>
        <p className="text-gray-300 text-lg mb-6">
          Main application for migration tools and services.
        </p>
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Migration Tools</h2>
          <p className="text-gray-400">Your migration application content goes here.</p>
        </div>
      </div>
    </div>
  )
}

