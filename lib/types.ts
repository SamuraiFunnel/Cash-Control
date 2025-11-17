// Tipi per l'applicazione

export interface BudgetCategory {
  id: string
  name: string
  percentage: number
  color: string
  order: number
}

export interface MonthlyBudget {
  id: string
  month: number // 1-12
  year: number
  totalIncome: number
  taxPercentage: number
  taxAmount: number
  netIncome: number
  categories: CategoryAllocation[]
  incomes: Income[]
  expenses: Expense[]
}

export interface CategoryAllocation {
  categoryId: string
  categoryName: string
  allocatedAmount: number
  spentAmount: number
  percentage: number
  color: string
}

export interface Income {
  id: string
  amount: number
  description: string
  date: string // ISO date string
}

export interface Expense {
  id: string
  amount: number
  description: string
  categoryId: string
  categoryName: string
  date: string // ISO date string
}

export interface AppData {
  categories: BudgetCategory[]
  monthlyBudgets: MonthlyBudget[]
}
