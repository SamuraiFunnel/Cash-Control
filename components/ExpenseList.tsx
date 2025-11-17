'use client'

import { format } from 'date-fns'
import { it } from 'date-fns/locale'
import type { Expense } from '@/lib/types'

interface ExpenseListProps {
  expenses: Expense[]
  month: number
  year: number
  onExpenseDeleted: () => void
}

export default function ExpenseList({
  expenses,
  month,
  year,
  onExpenseDeleted,
}: ExpenseListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount)
  }

  const handleDelete = async (expenseId: string) => {
    if (!confirm('Sei sicuro di voler eliminare questa spesa?')) {
      return
    }

    try {
      const response = await fetch(
        `/api/expense?id=${expenseId}&month=${month}&year=${year}`,
        {
          method: 'DELETE',
        }
      )

      if (response.ok) {
        onExpenseDeleted()
      }
    } catch (error) {
      console.error('Errore durante l\'eliminazione della spesa:', error)
    }
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Lista Spese
        </h2>
        <p className="text-gray-500 text-center py-8">
          Nessuna spesa registrata per questo mese
        </p>
      </div>
    )
  }

  // Ordina le spese per data (più recenti prima)
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Lista Spese ({expenses.length})
      </h2>

      <div className="space-y-2">
        {sortedExpenses.map((expense) => (
          <div
            key={expense.id}
            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex-1">
              <div className="font-medium text-gray-800">
                {expense.description}
              </div>
              <div className="flex gap-3 text-sm text-gray-600 mt-1">
                <span className="font-medium">{expense.categoryName}</span>
                <span>•</span>
                <span>
                  {format(new Date(expense.date), 'dd MMM yyyy', {
                    locale: it,
                  })}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-800">
                {formatCurrency(expense.amount)}
              </span>
              <button
                onClick={() => handleDelete(expense.id)}
                className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-colors"
                title="Elimina spesa"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-700">Totale Spese:</span>
          <span className="text-xl font-bold text-gray-800">
            {formatCurrency(
              expenses.reduce((sum, exp) => sum + exp.amount, 0)
            )}
          </span>
        </div>
      </div>
    </div>
  )
}
