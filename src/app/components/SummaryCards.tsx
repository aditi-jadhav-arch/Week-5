import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export function SummaryCards({ totalIncome, totalExpense, balance }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Balance Card */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-violet-500 to-purple-600 text-white">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-white/90">Total Balance</CardTitle>
          <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm">
            <Wallet className="h-5 w-5 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            ${balance.toFixed(2)}
          </div>
          <p className="text-xs text-white/80 mt-1">Current balance</p>
        </CardContent>
      </Card>

      {/* Income Card */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-emerald-500 to-green-600 text-white">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-white/90">Total Income</CardTitle>
          <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">${totalIncome.toFixed(2)}</div>
          <p className="text-xs text-white/80 mt-1">Money earned</p>
        </CardContent>
      </Card>

      {/* Expense Card */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-rose-500 to-red-600 text-white">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-white/90">Total Expense</CardTitle>
          <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm">
            <TrendingDown className="h-5 w-5 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">${totalExpense.toFixed(2)}</div>
          <p className="text-xs text-white/80 mt-1">Money spent</p>
        </CardContent>
      </Card>
    </div>
  );
}