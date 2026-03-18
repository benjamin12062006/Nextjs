import { TransactionList } from "@/app/dashboard/api/transaction-list";
import { fetchTransactions } from "@/lib/actions";

export default async function TransactionListWrapper({ range }) {
    const transactions = await fetchTransactions(range);
  return (
    <TransactionList initialTransactions={transactions} key={range} range={range} />
  );
}
