export type Transaction = {
    id: string;
    title: string;
    amount: number;
    userId: string;
    type:'INCOME' | 'EXPENSE';
    createdAt: string;
    updatedAt?: string;
}


export type TransactionInput = {
    title: string;
    amount: number;
    type:'INCOME' | 'EXPENSE'
}

export type TransactionUpdateInput = Partial<TransactionInput> & { id: string };