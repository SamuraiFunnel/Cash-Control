'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { BudgetCategory } from '@/lib/types'

export default function CategoriesPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<BudgetCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      const data = await response.json()
      setCategories(data)
    } catch (error) {
      console.error('Errore durante il caricamento delle categorie:', error)
      setError('Errore durante il caricamento delle categorie')
    } finally {
      setLoading(false)
    }
  }

  const handlePercentageChange = (id: string, newPercentage: number) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, percentage: newPercentage } : cat
      )
    )
    setError('')
  }

  const handleNameChange = (id: string, newName: string) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, name: newName } : cat))
    )
  }

  const handleColorChange = (id: string, newColor: string) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, color: newColor } : cat))
    )
  }

  const getTotalPercentage = () => {
    return categories.reduce((sum, cat) => sum + cat.percentage, 0)
  }

  const handleSave = async () => {
    const total = getTotalPercentage()

    if (total > 100) {
      setError('La somma delle percentuali non può superare 100%')
      return
    }

    setSaving(true)
    setError('')

    try {
      const response = await fetch('/api/categories', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categories }),
      })

      if (response.ok) {
        router.push('/gestione-denaro')
      } else {
        const data = await response.json()
        setError(data.error || 'Errore durante il salvataggio')
      }
    } catch (error) {
      console.error('Errore durante il salvataggio:', error)
      setError('Errore durante il salvataggio delle categorie')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Caricamento...</p>
          </div>
        </div>
      </main>
    )
  }

  const totalPercentage = getTotalPercentage()
  const remainingPercentage = 100 - totalPercentage

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/gestione-denaro"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                clipRule="evenodd"
              />
            </svg>
            Torna alla Gestione Denaro
          </Link>

          <h1 className="text-4xl font-bold text-gray-800">
            Modifica Categorie Budget
          </h1>
          <p className="text-gray-600 mt-2">
            Personalizza le percentuali di allocazione del budget
          </p>
        </div>

        {/* Riepilogo percentuali */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <span className="text-gray-700 font-medium">
                Percentuale Totale:
              </span>
              <span
                className={`ml-3 text-2xl font-bold ${
                  totalPercentage > 100
                    ? 'text-red-600'
                    : totalPercentage === 100
                    ? 'text-green-600'
                    : 'text-blue-600'
                }`}
              >
                {totalPercentage}%
              </span>
            </div>

            {remainingPercentage !== 0 && (
              <div>
                <span className="text-gray-700 font-medium">
                  {remainingPercentage > 0 ? 'Rimanente:' : 'Eccesso:'}
                </span>
                <span
                  className={`ml-3 text-xl font-bold ${
                    remainingPercentage > 0 ? 'text-blue-600' : 'text-red-600'
                  }`}
                >
                  {Math.abs(remainingPercentage)}%
                </span>
              </div>
            )}
          </div>

          {/* Barra di progresso */}
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all"
              style={{
                width: `${Math.min(totalPercentage, 100)}%`,
                backgroundColor:
                  totalPercentage > 100
                    ? '#EF4444'
                    : totalPercentage === 100
                    ? '#10B981'
                    : '#3B82F6',
              }}
            />
          </div>

          {remainingPercentage > 0 && (
            <p className="text-sm text-gray-600 mt-3">
              💡 Hai {remainingPercentage}% disponibile che puoi utilizzare per le
              tasse o distribuire tra le categorie esistenti
            </p>
          )}
        </div>

        {/* Categorie */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Categorie</h2>

          <div className="space-y-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* Colore */}
                  <div className="col-span-1">
                    <input
                      type="color"
                      value={category.color}
                      onChange={(e) =>
                        handleColorChange(category.id, e.target.value)
                      }
                      className="w-10 h-10 rounded cursor-pointer border-2 border-gray-300"
                      title="Cambia colore"
                    />
                  </div>

                  {/* Nome */}
                  <div className="col-span-6">
                    <input
                      type="text"
                      value={category.name}
                      onChange={(e) =>
                        handleNameChange(category.id, e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    />
                  </div>

                  {/* Percentuale */}
                  <div className="col-span-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.5"
                        value={category.percentage}
                        onChange={(e) =>
                          handlePercentageChange(
                            category.id,
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      />
                      <span className="text-gray-700 font-medium">%</span>
                    </div>
                  </div>

                  {/* Slider */}
                  <div className="col-span-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="0.5"
                      value={category.percentage}
                      onChange={(e) =>
                        handlePercentageChange(
                          category.id,
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Messaggio di errore */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800 font-medium">{error}</p>
          </div>
        )}

        {/* Pulsanti azione */}
        <div className="flex gap-4">
          <button
            onClick={handleSave}
            disabled={saving || totalPercentage > 100}
            className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {saving ? 'Salvataggio...' : 'Salva Modifiche'}
          </button>

          <Link
            href="/gestione-denaro"
            className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors text-center font-medium"
          >
            Annulla
          </Link>
        </div>

        {/* Info */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-medium text-blue-900 mb-2">ℹ️ Suggerimenti:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Puoi modificare nome, colore e percentuale di ogni categoria</li>
            <li>• La somma delle percentuali non può superare 100%</li>
            <li>
              • Se lasci spazio (es: 85% totale), puoi usare il 15% rimanente per
              le tasse
            </li>
            <li>
              • Le modifiche alle percentuali influenzeranno i futuri inserimenti
              di entrate
            </li>
          </ul>
        </div>
      </div>
    </main>
  )
}
