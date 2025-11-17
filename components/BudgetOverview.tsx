'use client'

import type { MonthlyBudget } from '@/lib/types'

interface BudgetOverviewProps {
  budget: MonthlyBudget
}

export default function BudgetOverview({ budget }: BudgetOverviewProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Riepilogo Budget
      </h2>

      {/* Riepilogo Entrate */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-700 font-medium">Entrate Totali:</span>
          <span className="text-xl font-bold text-blue-600">
            {formatCurrency(budget.totalIncome)}
          </span>
        </div>

        {budget.taxPercentage > 0 && (
          <>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600 text-sm">
                Tasse ({budget.taxPercentage}%):
              </span>
              <span className="text-sm text-red-600">
                -{formatCurrency(budget.taxAmount)}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-blue-200">
              <span className="text-gray-700 font-medium">Entrate Nette:</span>
              <span className="text-xl font-bold text-green-600">
                {formatCurrency(budget.netIncome)}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Categorie */}
      <div className="space-y-3">
        {budget.categories.map((category) => {
          const remaining = category.allocatedAmount - category.spentAmount
          const percentageUsed =
            category.allocatedAmount > 0
              ? (category.spentAmount / category.allocatedAmount) * 100
              : 0

          return (
            <div key={category.categoryId} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="font-medium text-gray-800">
                    {category.categoryName}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({category.percentage}%)
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {formatCurrency(category.allocatedAmount)}
                </span>
              </div>

              {/* Barra di progresso */}
              <div className="mb-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${Math.min(percentageUsed, 100)}%`,
                      backgroundColor:
                        percentageUsed > 100
                          ? '#EF4444'
                          : percentageUsed > 80
                          ? '#F59E0B'
                          : '#10B981',
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  Speso: {formatCurrency(category.spentAmount)}
                </span>
                <span
                  className={
                    remaining < 0
                      ? 'text-red-600 font-medium'
                      : 'text-green-600'
                  }
                >
                  Rimanente: {formatCurrency(remaining)}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Statistiche generali */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded">
            <div className="text-sm text-gray-600 mb-1">Totale Speso</div>
            <div className="text-lg font-bold text-gray-800">
              {formatCurrency(
                budget.categories.reduce((sum, cat) => sum + cat.spentAmount, 0)
              )}
            </div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded">
            <div className="text-sm text-gray-600 mb-1">Totale Rimanente</div>
            <div className="text-lg font-bold text-gray-800">
              {formatCurrency(
                budget.categories.reduce(
                  (sum, cat) => sum + (cat.allocatedAmount - cat.spentAmount),
                  0
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
