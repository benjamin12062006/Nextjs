import TransactionForm from "../../api/transaction-form";


export const metadata = {
  title:   "Add Transaction",
};

export default function AddTransactionPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Add Transaction</h1>
      <TransactionForm />
    </div>
  );
}
