import { useFormatCurrency } from "@/hooks/use-fomat-currency";
import { HandCoins, Wallet, Landmark, PiggyBank, Pencil } from "lucide-react";
import TransactionsItemRemoveButton from "./transactions-item-remove-button";
import Link from "next/link";
import { sizes, variants } from "@/lib/variants";

export default function TransactionItem({ 
   id, type, category, description, amount,onRemoved
 }) {
    const typesMap = {
        'Income':{
            icon: HandCoins,
            colors:'text-green-500 dark:text-green-400'
        },
        'Expense':{
            icon: Wallet,
            colors:'text-red-500 dark:text-red-400'
        },
        'Investment':{
            icon: Landmark,
            colors:'text-indigo-700 dark:text-indigo-300'
        },
        'Saving':{
            icon: PiggyBank,
            colors:'text-yellow-700 dark:text-yellow-300'
        }
    }
    const IconComponent = typesMap[type].icon;
    const colors = typesMap[type].colors;
    const formattedAmount = useFormatCurrency(amount);
    return (
        <div className="w-full flex items-center">
            <div className="flex items-center mr-4 grow">
                <IconComponent className={`${colors} mb-1.5 w-5 h-4 hidden sm:block `}/>
                <span>{description}</span>
            </div>
            <div className="min-w-[150px] items-center hidden md:flex">
                {category && <div className="rounded-md text-xs bg-gray-700 dark:bg-gray-100 text-gray-100 dark:text-black px-2 py-0.5"> {category}</div>}
            </div>

            <div className="min-w-[70px] text-right">{formattedAmount}</div>
            <div className="min-w-[100px] flex justify-end">
                <Link href={`/dashboard/transaction/${id}/edit`} className={`${variants['ghost']} ${sizes['sm']}`}>
                   <Pencil className="w-4 h-4" />
                </Link>
                <TransactionsItemRemoveButton id={id} onRemoved={onRemoved} />
            </div>
        </div>
    );
}
