import { useState, type SubmitEvent } from "react";
import type { TransactionInput } from "../types/transaction"


type TransactionFormProps = {
    onSubmit: (input: TransactionInput) => void;
}

function TransactionForm({onSubmit}: TransactionFormProps){

    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("")
    const [type, setType] = useState<TransactionInput["type"]>("INCOME")

    
    function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        onSubmit({title: title, amount: Number(amount), type: type})

        setTitle("")
        setAmount("")
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title:</label>
                <input id="title" type="text" value={title} onChange={(event) => setTitle(event.target.value)} />
                <label htmlFor="amount">Amount:</label>
                <input id="amount" type="number" value={amount} onChange={(event) => setAmount(event.target.value)} />
                <label htmlFor="type">Type:</label>
                <select id="type" value={type} onChange={(event) => setType(event.target.value as TransactionInput["type"])}>
                    <option value="EXPENSE">Expense</option>
                    <option value="INCOME">Income</option>
                </select>
                <button type="submit">Add</button>

            </form>
        </div>
    )
}

export default TransactionForm