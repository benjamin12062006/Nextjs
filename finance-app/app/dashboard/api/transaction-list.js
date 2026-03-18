'use client'
import TransactionItem from "@/components/transaction-item";
import TransactionSummaryItem from "@/components/transaction-summary-item";
import Separator from "@/components/separator";
import { groupAndSumTransactionsByDate } from "@/lib/utlis";
import { useState } from "react";
import Button from "@/components/button";
import { fetchTransactions } from "@/lib/actions";
import { Loader } from "lucide-react";


export function TransactionList({range,initialTransactions}) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [buttonHidden, setButtonHidden] = useState(initialTransactions.length === 0);
  const [loading, setLoading] = useState(false);
  const grouped = groupAndSumTransactionsByDate(transactions);

  const handleClick = async e =>{
    setLoading(true);
    let nextTransaction;
    try{
      nextTransaction = await fetchTransactions(range, transactions.length, 10);
      setButtonHidden(nextTransaction.length === 0);
      setTransactions(prev => [...prev, ...nextTransaction]); 
    }finally{
      setLoading(false);
    }
  }
  const handleRemoved = (id) => () =>  setTransactions(prev => [...prev].filter(t => t.id !== id))

  
  return (
    <div className="space-y-8">
      {Object.entries(grouped).map(([date, { transactions, amount }]) => (
        <div key={date}>
          <TransactionSummaryItem date={date} amount={amount} />
          <Separator />
          <section className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id}>
                <TransactionItem {...transaction} onRemoved={handleRemoved(transaction.id)} />
              </div>
            ))}
          </section>
        </div>
      ))}
      {transactions.length === 0 && (
        <div className="text-center text-gray-400 dark:text-gray-500">
          No transactions found.
        </div>
      )}
      {!buttonHidden && (
        <div className="flex justify-center">
            <Button disabled={loading} variant="ghost" onClick={handleClick}>
          <div className="flex items-center space-x-1">
              {loading && <Loader />}
              LOAD MORE
            </div>
          </Button>
        </div>
      )}
    </div>
  );
}
