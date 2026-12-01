export type Transaction = {
    id: string;
    title: string;
    amount: number;
    userId: string;
    type:'INCOME' | 'EXPENSE';
    createdAt: string;
    updatedAt?: string;
}


export type TransactionDto = {
    title: string;
    amount: number;
    type:'INCOME' | 'EXPENSE'
}

export type TransactionUpdateDto = Partial<TransactionDto> & { id: string };