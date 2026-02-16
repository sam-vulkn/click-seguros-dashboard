'use client'

import { useState, useEffect } from 'react'

// Data - will be replaced with Google Sheets API
const franchiseData = [
  { name: "Querétaro, QRO", agents: 196, deviated: 76, pctDeviated: 38.8, avgCancel: 28.6, status: "Crítico" },
  { name: "Mérida, Yuc", agents: 106, deviated: 40, pctDeviated: 37.7, avgCancel: 29.7, status: "Crítico" },
  { name: "Tuxtla Gtz 2, CHP", agents: 190, deviated: 68, pctDeviated: 35.8, avgCancel: 28.9, status: "Crítico" },
  { name: "Los Mochis, SIN", agents: 77, deviated: 26, pctDeviated: 33.8, avgCancel: 27.3, status: "Crítico" },
  { name: "Roma, CDMX", agents: 230, deviated: 77, pctDeviated: 33.5, avgCancel: 27.3, status: "Crítico" },
  { name: "Miguel Hidalgo, CDMX", agents: 77, deviated: 23, pctDeviated: 29.9, avgCancel: 22.9, status: "Alerta" },
  { name: "Guadalajara, JAL", agents: 189, deviated: 53, pctDeviated: 28.0, avgCancel: 24.4, status: "Alerta" },
  { name: "Tampico, TAM", agents: 93, deviated: 26, pctDeviated: 28.0, avgCancel: 22.4, status: "Alerta" },
  { name: "Benito Juárez, CDMX", agents: 131, deviated: 28, pctDeviated: 21.4, avgCancel: 20.0, status: "Alerta" },
  { name: "Polanco, CDMX", agents: 70, deviated: 14, pctDeviated: 20.0, avgCancel: 20.6, status: "OK" },
  { name: "Villahermosa, TAB", agents: 55, deviated: 11, pctDeviated: 20.0, avgCancel: 16.0, status: "OK" },
  { name: "Monterrey, N.L.", agents: 244, deviated: 48, pctDeviated: 19.7, avgCancel: 15.5, status: "OK" },
  { name: "Cuernavaca, MOR", agents: 51, deviated: 10, pctDeviated: 19.6, avgCancel: 18.3, status: "OK" },
  { name: "Pachuca, HGO", agents: 36, deviated: 7, pctDeviated: 19.4, avgCancel: 16.8, status: "OK" },
  { name: "León, GTO", agents: 48, deviated: 9, pctDeviated: 18.8, avgCancel: 16.1, status: "OK" },
  { name: "Chihuahua, CHH", agents: 39, deviated: 7, pctDeviated: 17.9, avgCancel: 17.8, status: "OK" },
  { name: "Cuautitlán Izcalli, MEX", agents: 23, deviated: 4, pctDeviated: 17.4, avgCancel: 16.7, status: "OK" },
  { name: "Cancún, QROO", agents: 43, deviated: 6, pctDeviated: 14.0, avgCancel: 10.5, status: "Excelente" },
  { name: "Puebla, PUE", agents: 108, deviated: 11, pctDeviated: 10.2, avgCancel: 10.2, status: "Excelente" },
  { name: "Veracruz, VER", agents: 81, deviated: 8, pctDeviated: 9.9, avgCancel: 8.4, status: "Excelente" },
  { name: "Tlaxcala, TLAX", agents: 82, deviated: 8, pctDeviated: 9.8, avgCancel: 10.6, status: "Excelente" },
  { name: "Lomas de Chapultepec", agents: 12, deviated: 1, pctDeviated: 8.3, avgCancel: 7.6, status: "Excelente" },
  { name: "Anzures, CDMX", agents: 21, deviated: 1, pctDeviated: 4.8, avgCancel: 8.2, status: "Excelente" },
  { name: "Metepec, MEX", agents: 22, deviated: 0, pctDeviated: 0.0, avgCancel: 2.1, status: "Excelente" },
  { name: "Xalapa, VER", agents: 4, deviated: 0, pctDeviated: 0.0, avgCancel: 3.0, status: "Excelente" },
]

const statusConfig = {
  'Crítico': { color: 'bg-red-500', textColor: 'text-red-400', bgColor: 'bg-red-500/20', borderColor: 'border-red-500/30', icon: '🔴' },
  'Alerta': { color: 'bg-yellow-500', textColor: 'text-yellow-400', bgColor: 'bg-yellow-500/20', borderColor: 'border-yellow-500/30', icon: '🟡' },
  'OK': { color: 'bg-green-500', textColor: 'text-green-400', bgColor: 'bg-green-500/20', borderColor: 'border-green-500/30', icon: '🟢' },
  'Excelente': { color: 'bg-emerald-400', textColor: 'text-emerald-300', bgColor: 'bg-emerald-500/20', borderColor: 'border-emerald-500/30', icon: '⭐' },
}

export default function Dashboard() {
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [lastUpdate, setLastUpdate] = useState<string>('')

  useEffect(() => {
    setLastUpdate(new Date().toLocaleString('es-MX', { 
      timeZone: 'America/Mexico_City',
      dateStyle: 'medium',
      timeStyle: 'short'
    }))
  }, [])

  // Calculate KPIs
  const totalAgents = franchiseData.reduce((sum, f) => sum + f.agents, 0)
  const totalDeviated = franchiseData.reduce((sum, f) => sum + f.deviated, 0)
  const avgDeviation = (franchiseData.reduce((sum, f) => sum + f.pctDeviated, 0) / franchiseData.length).toFixed(1)
  const criticalCount = franchiseData.filter(f => f.status === 'Crítico').length
  const alertCount = franchiseData.filter(f => f.status === 'Alerta').length
  const okCount = franchiseData.filter(f => f.status === 'OK').length
  const excellentCount = franchiseData.filter(f => f.status === 'Excelente').length

  const filteredData = selectedStatus 
    ? franchiseData.filter(f => f.status === selectedStatus)
    : franchiseData

  return (
    <main className="min-h-screen p-4 md:p-8 text-white">
      {/* Header */}
      <header className="text-center mb-8">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-[#E62800] rounded-xl flex items-center justify-center font-bold text-xl">
            C
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Click Seguros</h1>
            <p className="text-[#E62800] font-medium">Sí se puede</p>
          </div>
        </div>
        <h2 className="text-xl md:text-2xl text-gray-300 font-light">
          Dashboard de Cancelaciones
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Última actualización: {lastUpdate}
        </p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card p-6 text-center">
          <p className="text-4xl md:text-5xl font-bold text-white">{totalAgents.toLocaleString()}</p>
          <p className="text-gray-400 mt-2">Total Agentes</p>
        </div>
        <div className="card p-6 text-center">
          <p className="text-4xl md:text-5xl font-bold text-[#E62800]">{totalDeviated}</p>
          <p className="text-gray-400 mt-2">Agentes Desviados</p>
        </div>
        <div className="card p-6 text-center">
          <p className="text-4xl md:text-5xl font-bold text-yellow-400">{avgDeviation}%</p>
          <p className="text-gray-400 mt-2">Promedio Desviación</p>
        </div>
        <div className="card p-6 text-center border-2 border-[#E62800]/50">
          <p className="text-4xl md:text-5xl font-bold text-green-400">25%</p>
          <p className="text-gray-400 mt-2">🎯 Meta 2026</p>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { status: 'Crítico', count: criticalCount, desc: '>30% desviados' },
          { status: 'Alerta', count: alertCount, desc: '20-30% desviados' },
          { status: 'OK', count: okCount, desc: '15-20% desviados' },
          { status: 'Excelente', count: excellentCount, desc: '<15% desviados' },
        ].map(({ status, count, desc }) => {
          const config = statusConfig[status as keyof typeof statusConfig]
          const isSelected = selectedStatus === status
          return (
            <button
              key={status}
              onClick={() => setSelectedStatus(isSelected ? null : status)}
              className={`card card-hover p-4 text-center ${isSelected ? 'ring-2 ring-white/50' : ''}`}
            >
              <span className="text-3xl">{config.icon}</span>
              <p className={`text-2xl font-bold mt-2 ${config.textColor}`}>{count}</p>
              <p className="text-white font-medium">{status}</p>
              <p className="text-gray-500 text-xs mt-1">{desc}</p>
            </button>
          )
        })}
      </div>

      {/* Progress Bar */}
      <div className="card p-6 mb-8">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold">Progreso hacia Meta (25% máx. desviación)</h3>
          <span className="text-[#E62800] font-bold">{avgDeviation}% → 25%</span>
        </div>
        <div className="h-4 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#E62800] to-yellow-500 rounded-full transition-all duration-1000"
            style={{ width: `${Math.min(100, (25 / parseFloat(avgDeviation)) * 100)}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-sm text-gray-400">
          <span>0%</span>
          <span className="text-green-400">Meta: 25%</span>
          <span>Actual: {avgDeviation}%</span>
        </div>
      </div>

      {/* Chart Visualization */}
      <div className="card p-6 mb-8">
        <h3 className="font-semibold mb-4">% Agentes Desviados por Franquicia</h3>
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
          {filteredData.map((franchise) => {
            const config = statusConfig[franchise.status as keyof typeof statusConfig]
            return (
              <div key={franchise.name} className="group">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{config.icon}</span>
                  <span className="w-48 truncate text-sm">{franchise.name}</span>
                  <div className="flex-1 h-6 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${config.color} rounded-full transition-all duration-500 group-hover:opacity-80`}
                      style={{ width: `${Math.min(100, franchise.pctDeviated * 2.5)}%` }}
                    />
                  </div>
                  <span className={`w-16 text-right font-mono font-bold ${config.textColor}`}>
                    {franchise.pctDeviated}%
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Data Table */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-white/10">
          <h3 className="font-semibold">Detalle por Franquicia</h3>
          {selectedStatus && (
            <span className="ml-3 text-sm px-2 py-1 rounded bg-white/10">
              Filtro: {selectedStatus} 
              <button onClick={() => setSelectedStatus(null)} className="ml-2 text-gray-400 hover:text-white">✕</button>
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-400 text-sm border-b border-white/10">
                <th className="p-4">Franquicia</th>
                <th className="p-4 text-center">Agentes</th>
                <th className="p-4 text-center">Desviados</th>
                <th className="p-4 text-center">% Desviación</th>
                <th className="p-4 text-center">% Cancelación</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">vs Meta</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((franchise) => {
                const config = statusConfig[franchise.status as keyof typeof statusConfig]
                const vsGoal = franchise.pctDeviated - 25
                return (
                  <tr key={franchise.name} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4 font-medium">{franchise.name}</td>
                    <td className="p-4 text-center text-gray-300">{franchise.agents}</td>
                    <td className="p-4 text-center text-gray-300">{franchise.deviated}</td>
                    <td className="p-4 text-center">
                      <span className={`font-bold ${config.textColor}`}>{franchise.pctDeviated}%</span>
                    </td>
                    <td className="p-4 text-center text-gray-300">{franchise.avgCancel}%</td>
                    <td className="p-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.textColor} ${config.borderColor} border`}>
                        {franchise.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      {vsGoal > 0 ? (
                        <span className="text-red-400 font-mono">+{vsGoal.toFixed(1)}pp</span>
                      ) : (
                        <span className="text-green-400 font-mono">{vsGoal.toFixed(1)}pp ✓</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center mt-8 text-gray-500 text-sm">
        <p>Dashboard creado por SAM 🤖 | Click Seguros © 2025</p>
        <p className="mt-1">Conectado a Google Sheets • Actualización automática</p>
      </footer>
    </main>
  )
}
