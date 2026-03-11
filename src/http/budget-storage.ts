import AsyncStorage from '@react-native-async-storage/async-storage'
import type { StatusType } from '../types/status-type'
import type { Budget } from '../components/budget-card'

export const ITEM_STORAGE_KEY = "@budget:items"

export interface IService {
    id?: string
    name: string
    description: string
    price: number
    quantity: number
}

export interface IBudget {
    id: string
    title: string
    client: string
    status: StatusType
    discount: number
    services: IService[]
    createdAt?: string
    updatedAt?: string
}

export interface BudgetFiltering {
    status?: StatusType
    orderBy?: 'asc' | 'desc'
    orderByAmount?: 'asc' | 'desc'
    title?: string
}

export async function getBudgets({
    status,
    orderBy,
    orderByAmount,
    title
}: BudgetFiltering): Promise<Budget[]> {
    try {
        const storage = await AsyncStorage.getItem(ITEM_STORAGE_KEY)

        const budgets: IBudget[] = storage ? JSON.parse(storage) : []

        let filtered = status
            ? budgets.filter(budget => budget.status === status)
            : budgets
        filtered = title ? filtered.filter(budget =>
                budget.title.toLowerCase().includes(title.toLowerCase())
            )
            : filtered
        const finalOrderBy = orderBy ?? 'desc'

        if (orderByAmount) {
            filtered.sort((a, b) => {
                const totalA = a.services.reduce((t, s) => t + s.price * s.quantity, 0)
                const totalB = b.services.reduce((t, s) => t + s.price * s.quantity, 0)

                return orderByAmount === 'asc'
                    ? totalA - totalB
                    : totalB - totalA
            })
        } else {
            filtered.sort((a, b) => {
                const dateA = new Date(a.createdAt ?? '').getTime()
                const dateB = new Date(b.createdAt ?? '').getTime()

                return finalOrderBy === 'asc'
                    ? dateA - dateB
                    : dateB - dateA
            })
        }

        return filtered.map(budget => ({
            id: budget.id,
            title: budget.title,
            client: budget.client,
            amount: budget.services
                .reduce((total, item) => item.price * item.quantity + total, 0)
                .toFixed(2),
            status: budget.status
        }))

    } catch (error) {
        console.error('Error accessing budget storage:', error)
        return []
    }
}

export async function getBudgetById(id:string): Promise<IBudget | null> {
    try {
        const storage = await AsyncStorage.getItem(ITEM_STORAGE_KEY)
        
        if(!storage) return null

        const budgets: IBudget[]  = JSON.parse(storage) 
        const budget = budgets.find(budget => budget.id === id)

        if(!budget) return null

        return {
            id: budget.id,
            title: budget.title,
            client: budget.client,
            status: budget.status,
            discount: budget.discount,
            services: budget.services,
            createdAt: budget.createdAt,
            updatedAt: budget.updatedAt
        }
    } catch (error) {
        console.error('Error accessing budget storage:', error)
        return null
    }
}

export async function saveBudget(budget: IBudget) {
    try {
        const storage = await AsyncStorage.getItem(ITEM_STORAGE_KEY)
        const budgets: IBudget[] = storage ? JSON.parse(storage) : []
        const existingIndex = budgets.findIndex(b => b.id === budget.id)

        if (existingIndex >= 0) {
            budgets[existingIndex] = budget
        } else {
            budgets.push(budget)
        }
        await AsyncStorage.setItem(ITEM_STORAGE_KEY, JSON.stringify(budgets))
    } catch (error) {
        console.error('Error saving budget:', error)
    }
}

export async function deleteBudget(id: string) {
    try {
        const storage = await AsyncStorage.getItem(ITEM_STORAGE_KEY)
        if (!storage) return
        const budgets: IBudget[] = JSON.parse(storage)
        const updatedBudgets = budgets.filter(budget => budget.id !== id)
        await AsyncStorage.setItem(ITEM_STORAGE_KEY, JSON.stringify(updatedBudgets))
    } catch (error) {
        console.error('Error deleting budget:', error)
    }
}