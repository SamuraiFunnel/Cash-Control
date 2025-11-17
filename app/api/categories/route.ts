import { NextRequest, NextResponse } from 'next/server'
import { getCategories, updateCategories } from '@/lib/db'

export async function GET() {
  const categories = getCategories()
  return NextResponse.json(categories)
}

export async function PUT(request: NextRequest) {
  const body = await request.json()
  const { categories } = body

  // Valida che le percentuali sommino a 100 (o meno se c'è spazio per tasse)
  const totalPercentage = categories.reduce(
    (sum: number, cat: any) => sum + cat.percentage,
    0
  )

  if (totalPercentage > 100) {
    return NextResponse.json(
      { error: 'La somma delle percentuali non può superare 100%' },
      { status: 400 }
    )
  }

  updateCategories(categories)
  return NextResponse.json(categories)
}
