import { useMemo } from "react";
import { SquareArrowDownLeft , ArrowUpRight} from 'lucide-react';
import { useFormatCurrency } from "@/hooks/use-fomat-currency";

export default function Trend({
    type, amount, prevAmount
}) {


    const colorClasses = {
        'Income': 'text-green-700 dark:text-green-300',
        'Expense': 'text-red-700 dark:text-red-300',
        'Investment': 'text-indigo-700 dark:text-indigo-300',
        'Saving': 'text-yellow-700 dark:text-yellow-300'
    }


    const calcPercentageChange = (amount, prevAmount) =>{
        if(!prevAmount || !amount) return 0;
        return ((amount -prevAmount)/prevAmount) * 100;
    }
    const percentageChange = useMemo( // useMemo es: devuelve el resultado alamacenado de la cache de lo ya calculado
        () => calcPercentageChange(amount, prevAmount).toFixed(2),
        [amount,prevAmount]
    )

    const  formatCurrency = useFormatCurrency(amount);

  return <div>
        <div className={`font-bold ${colorClasses[type]}`}>{type}</div>
        <div className="text-2xl font-semibold text-black dark:text-white mb-2">
            {formatCurrency}
        </div>
        <div className="flex space-x-1 items-center text-sm">
            {percentageChange <= 0 && <SquareArrowDownLeft className="text-red-500"/>}
            {percentageChange >= 0 && <ArrowUpRight className="text-green-500 dark:text-green-300"/>}
            <div> {percentageChange} % vs last period</div>
        </div>
  </div>
}
