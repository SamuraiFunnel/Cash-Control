import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import { getOrCreateMonthlyBudget, updateMonthlyBudget, getCategories } from '@/lib/db'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { amount, description, date, month, year, taxPercentage } = body

  // Ottieni o crea il budget mensile
  const budget = getOrCreateMonthlyBudget(month, year)
  const categories = getCategories()

  // Aggiungi l'entrata
  const income = {
    id: uuidv4(),
    amount: parseFloat(amount),
    description,
    date,
  }

  budget.incomes.push(income)

  // Ricalcola i totali
  budget.totalIncome = budget.incomes.reduce((sum, inc) => sum + inc.amount, 0)
  budget.taxPercentage = taxPercentage || 0
  budget.taxAmount = (budget.totalIncome * budget.taxPercentage) / 100
  budget.netIncome = budget.totalIncome - budget.taxAmount

  // Ricalcola le allocazioni per categoria
  budget.categories = categories.map((cat) => {
    const existing = budget.categories.find((c) => c.categoryId === cat.id)
    const allocatedAmount = (budget.netIncome * cat.percentage) / 100

    return {
      categoryId: cat.id,
      categoryName: cat.name,
      allocatedAmount,
      spentAmount: existing?.spentAmount || 0,
      percentage: cat.percentage,
      color: cat.color,
    }
  })

  updateMonthlyBudget(budget)
  return NextResponse.json(budget)
}
