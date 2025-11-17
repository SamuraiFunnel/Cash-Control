import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'
import type { AppData, BudgetCategory, MonthlyBudget } from './types'

const DATA_DIR = path.join(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'db.json')

// Categorie predefinite
const DEFAULT_CATEGORIES: BudgetCategory[] = [
  {
    id: uuidv4(),
    name: 'Sopravvivenza',
    percentage: 55,
    color: '#EF4444',
    order: 1,
  },
  {
    id: uuidv4(),
    name: 'Investimenti a lungo termine',
    percentage: 10,
    color: '#10B981',
    order: 2,
  },
  {
    id: uuidv4(),
    name: 'Beneficenza',
    percentage: 10,
    color: '#F59E0B',
    order: 3,
  },
  {
    id: uuidv4(),
    name: 'Formazione',
    percentage: 10,
    color: '#3B82F6',
    order: 4,
  },
  {
    id: uuidv4(),
    name: 'Sicurezza',
    percentage: 10,
    color: '#8B5CF6',
    order: 5,
  },
  {
    id: uuidv4(),
    name: 'Divertimento',
    percentage: 5,
    color: '#EC4899',
    order: 6,
  },
]

// Inizializza il database
function initDB(): AppData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }

  if (!fs.existsSync(DATA_FILE)) {
    const initialData: AppData = {
      categories: DEFAULT_CATEGORIES,
      monthlyBudgets: [],
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2))
    return initialData
  }

  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
}

// Leggi i dati
export function readDB(): AppData {
  return initDB()
}

// Scrivi i dati
export function writeDB(data: AppData): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
}

// Ottieni o crea budget mensile
export function getOrCreateMonthlyBudget(month: number, year: number): MonthlyBudget {
  const data = readDB()

  let budget = data.monthlyBudgets.find(
    (b) => b.month === month && b.year === year
  )

  if (!budget) {
    budget = {
      id: uuidv4(),
      month,
      year,
      totalIncome: 0,
      taxPercentage: 0,
      taxAmount: 0,
      netIncome: 0,
      categories: data.categories.map((cat) => ({
        categoryId: cat.id,
        categoryName: cat.name,
        allocatedAmount: 0,
        spentAmount: 0,
        percentage: cat.percentage,
        color: cat.color,
      })),
      incomes: [],
      expenses: [],
    }

    data.monthlyBudgets.push(budget)
    writeDB(data)
  }

  return budget
}

// Aggiorna budget mensile
export function updateMonthlyBudget(budget: MonthlyBudget): void {
  const data = readDB()
  const index = data.monthlyBudgets.findIndex((b) => b.id === budget.id)

  if (index !== -1) {
    data.monthlyBudgets[index] = budget
    writeDB(data)
  }
}

// Ottieni tutte le categorie
export function getCategories(): BudgetCategory[] {
  return readDB().categories
}

// Aggiorna categorie
export function updateCategories(categories: BudgetCategory[]): void {
  const data = readDB()
  data.categories = categories
  writeDB(data)
}

// Calcola le allocazioni per il budget
export function calculateAllocations(
  netIncome: number,
  categories: BudgetCategory[]
): number[] {
  return categories.map((cat) => (netIncome * cat.percentage) / 100)
}
