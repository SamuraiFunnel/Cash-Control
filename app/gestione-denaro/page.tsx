'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import IncomeForm from '@/components/IncomeForm'
import ExpenseForm from '@/components/ExpenseForm'
import BudgetOverview from '@/components/BudgetOverview'
import ExpenseList from '@/components/ExpenseList'
import type { MonthlyBudget, BudgetCategory } from '@/lib/types'

const MONTHS = [
  'Gennaio',
  'Febbraio',
  'Marzo',
  'Aprile',
  'Maggio',
  'Giugno',
  'Luglio',
  'Agosto',
  'Settembre',
  'Ottobre',
  'Novembre',
  'Dicembre',
]

export default function GestioneDenaro() {
  const currentDate = new Date()
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear())
  const [budget, setBudget] = useState<MonthlyBudget | null>(null)
  const [categories, setCategories] = useState<BudgetCategory[]>([])
  const [loading, setLoading] = useState(true)

  const loadData = async () => {
    setLoading(true)
    try {
      // Carica il budget mensile
      const budgetResponse = await fetch(
        `/api/budget/${selectedYear}/${selectedMonth}`
      )
      const budgetData = await budgetResponse.json()
      setBudget(budgetData)

      // Carica le categorie
      const categoriesResponse = await fetch('/api/categories')
      const categoriesData = await categoriesResponse.json()
      setCategories(categoriesData)
    } catch (error) {
      console.error('Errore durante il caricamento dei dati:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [selectedMonth, selectedYear])

  const handleMonthChange = (month: number) => {
    setSelectedMonth(month)
  }

  const handleYearChange = (year: number) => {
    setSelectedYear(year)
  }

  const generateYears = () => {
    const years = []
    const startYear = currentDate.getFullYear() - 2
    const endYear = currentDate.getFullYear() + 1
    for (let year = startYear; year <= endYear; year++) {
      years.push(year)
    }
    return years
  }

  if (loading || !budget) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Caricamento...</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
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
            Torna alla Home
          </Link>

          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold text-gray-800">
              Gestione Denaro
            </h1>

            <div className="flex gap-4">
              <Link
                href="/gestione-denaro/categorie"
                className="bg-white px-4 py-2 rounded-lg shadow hover:shadow-md transition-shadow text-gray-700 font-medium"
              >
                Modifica Categorie
              </Link>
            </div>
          </div>
        </div>

        {/* Selettore Mese/Anno */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex gap-4 items-center">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mese
              </label>
              <div className="grid grid-cols-6 gap-2">
                {MONTHS.map((month, index) => (
                  <button
                    key={month}
                    onClick={() => handleMonthChange(index + 1)}
                    className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                      selectedMonth === index + 1
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {month.substring(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-40">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Anno
              </label>
              <select
                value={selectedYear}
                onChange={(e) => handleYearChange(parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              >
                {generateYears().map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 text-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {MONTHS[selectedMonth - 1]} {selectedYear}
            </h2>
          </div>
        </div>

        {/* Griglia principale */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Colonna sinistra - Forms */}
          <div className="space-y-6">
            <IncomeForm
              month={selectedMonth}
              year={selectedYear}
              onIncomeAdded={loadData}
              currentTaxPercentage={budget.taxPercentage}
            />
            <ExpenseForm
              month={selectedMonth}
              year={selectedYear}
              categories={categories}
              onExpenseAdded={loadData}
            />
          </div>

          {/* Colonna centrale - Budget Overview */}
          <div>
            <BudgetOverview budget={budget} />
          </div>

          {/* Colonna destra - Lista Spese */}
          <div>
            <ExpenseList
              expenses={budget.expenses}
              month={selectedMonth}
              year={selectedYear}
              onExpenseDeleted={loadData}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
