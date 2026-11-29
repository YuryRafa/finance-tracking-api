import type { Transaction } from "../types/transaction"

type TransactionsCardProps = {
    transaction: Transaction
}

function TransactionCard({transaction}: TransactionsCardProps) {
    return (
        <div>
            <h3>{transaction.title}</h3>
            <p>{transaction.amount}</p>
            <p>{transaction.type}</p>

        </div>
    );
}
export default TransactionCard;