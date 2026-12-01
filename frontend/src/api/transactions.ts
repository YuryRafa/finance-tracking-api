import apiClient from '../lib/api'
import { type TransactionDto} from '../types/transaction'

export const addTransaction = async ({title, amount, type}: TransactionDto) => {

    const response =  await apiClient.post('/transactions/create', {title, amount, type})
    return response.data

}

export const listTransactions = async () => {
    const response = await apiClient.get('/transactions/list')
    return response.data
}