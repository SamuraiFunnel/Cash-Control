'use client'

import { useState } from 'react'

interface IncomeFormProps {
  month: number
  year: number
  onIncomeAdded: () => void
  currentTaxPercentage: number
}

export default function IncomeForm({
  month,
  year,
  onIncomeAdded,
  currentTaxPercentage,
}: IncomeFormProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [taxPercentage, setTaxPercentage] = useState(currentTaxPercentage.toString())
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/income', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parseFloat(amount),
          description,
          date: new Date().toISOString(),
          month,
          year,
          taxPercentage: parseFloat(taxPercentage) || 0,
        }),
      })

      if (response.ok) {
        setAmount('')
        setDescription('')
        onIncomeAdded()
      }
    } catch (error) {
      console.error('Errore durante l\'aggiunta dell\'entrata:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Aggiungi Entrata
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descrizione
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            placeholder="Es: Stipendio, Bonus..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Importo (€)
          </label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            placeholder="0.00"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Percentuale Tasse (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={taxPercentage}
            onChange={(e) => setTaxPercentage(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            placeholder="0"
          />
          <p className="text-sm text-gray-500 mt-1">
            Lascia 0 se non applicabile
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {loading ? 'Aggiunta in corso...' : 'Aggiungi Entrata'}
        </button>
      </div>
    </form>
  )
}
