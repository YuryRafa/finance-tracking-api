import { useState } from "react";
import TransactionCard from "./components/TransactionCard";
import type { Transaction, TransactionInput } from "./types/transaction";
import TransactionForm from "./components/TransactionForm";

const sampleTransaction: Transaction = {
  id: "09cbf6a4-e7dd-46a8-b92e-1e6eaf9cfb31",
  title: "Monthly salary",
  amount: 3000,
  type: "INCOME",
  userId: "b3e4f1f2-9e35-4eb2-a1c7-8b1d5f6c2a90",
  createdAt: "2026-11-28T20:17:26.649Z",
};

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    sampleTransaction,
  ]);

  function handleAddTransaction(input:TransactionInput){
    const newTransaction: Transaction ={
      ...input,
      id: crypto.randomUUID(),
      userId: crypto.randomUUID(),
      createdAt: new Date().toISOString(),

    };

    setTransactions([newTransaction, ...transactions])

  }

  return (
    <div>
      <TransactionForm onSubmit={handleAddTransaction}/>
      <h1>Finance Tracker</h1>

      {transactions.map((transaction) => (
        <TransactionCard key={transaction.id} transaction={transaction} />
      ))}

      <button>
        Add transaction
      </button>
      
    </div>
  );
}

export default App;