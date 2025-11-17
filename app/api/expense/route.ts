import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import { getOrCreateMonthlyBudget, updateMonthlyBudget } from '@/lib/db'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { amount, description, categoryId, categoryName, date, month, year } = body

  // Ottieni il budget mensile
  const budget = getOrCreateMonthlyBudget(month, year)

  // Aggiungi la spesa
  const expense = {
    id: uuidv4(),
    amount: parseFloat(amount),
    description,
    categoryId,
    categoryName,
    date,
  }

  budget.expenses.push(expense)

  // Aggiorna l'importo speso per la categoria
  const categoryAllocation = budget.categories.find(
    (c) => c.categoryId === categoryId
  )

  if (categoryAllocation) {
    categoryAllocation.spentAmount += parseFloat(amount)
  }

  updateMonthlyBudget(budget)
  return NextResponse.json(budget)
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const expenseId = searchParams.get('id')
  const month = parseInt(searchParams.get('month') || '0')
  const year = parseInt(searchParams.get('year') || '0')

  if (!expenseId || !month || !year) {
    return NextResponse.json({ error: 'Parametri mancanti' }, { status: 400 })
  }

  const budget = getOrCreateMonthlyBudget(month, year)
  const expenseIndex = budget.expenses.findIndex((e) => e.id === expenseId)

  if (expenseIndex === -1) {
    return NextResponse.json({ error: 'Spesa non trovata' }, { status: 404 })
  }

  const expense = budget.expenses[expenseIndex]

  // Rimuovi l'importo dal totale speso della categoria
  const categoryAllocation = budget.categories.find(
    (c) => c.categoryId === expense.categoryId
  )

  if (categoryAllocation) {
    categoryAllocation.spentAmount -= expense.amount
  }

  // Rimuovi la spesa
  budget.expenses.splice(expenseIndex, 1)

  updateMonthlyBudget(budget)
  return NextResponse.json(budget)
}
