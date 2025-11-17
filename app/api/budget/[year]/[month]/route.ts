import { NextRequest, NextResponse } from 'next/server'
import { getOrCreateMonthlyBudget, updateMonthlyBudget } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ year: string; month: string }> }
) {
  const { year, month } = await params
  const budget = getOrCreateMonthlyBudget(parseInt(month), parseInt(year))
  return NextResponse.json(budget)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ year: string; month: string }> }
) {
  const { year, month } = await params
  const body = await request.json()

  const currentBudget = getOrCreateMonthlyBudget(parseInt(month), parseInt(year))
  const updatedBudget = { ...currentBudget, ...body }

  updateMonthlyBudget(updatedBudget)
  return NextResponse.json(updatedBudget)
}
