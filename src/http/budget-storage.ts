import AsyncStorage from '@react-native-async-storage/async-storage'
import type { StatusType } from '../types/status-type'

export const ITEM_STORAGE_KEY = "@budget:items"

interface IService {
    id: string
    name: string
    description: string
    price: number
    quantity: number
}

interface IBudget {
    id: string
    title: string
    client: string
    status: StatusType
    services: IService[]
}


export async function getBudgets() {
    try {
        const storage = await AsyncStorage.getItem(ITEM_STORAGE_KEY)

        return storage ? JSON.parse(storage) : []
    } catch (error) {
        console.error('Error accessing budget storage:', error)
    }
}

export async function getBudgetById(id:string) {
    try {
        const storage = await AsyncStorage.getItem(ITEM_STORAGE_KEY)
        
        if(!storage) return null

        const budgets: IBudget[] = JSON.parse(storage) 
        const budget = budgets.find(budget => budget.id === id)

        return budget || null
    } catch (error) {
        console.error('Error accessing budget storage:', error)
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