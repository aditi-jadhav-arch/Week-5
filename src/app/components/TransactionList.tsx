import { Trash2, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Transaction } from './TransactionForm';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export function TransactionList({ transactions, onDeleteTransaction }: TransactionListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <Card className="border-none shadow-lg">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-gray-50">
        <CardTitle className="text-xl">Transaction History</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        {transactions.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <div className="mb-3 opacity-50">
              <Wallet className="h-16 w-16 mx-auto" />
            </div>
            <p className="text-lg">No transactions yet</p>
            <p className="text-sm">Add your first transaction above to get started!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 rounded-xl border bg-gradient-to-r from-white to-gray-50 hover:shadow-md transition-all duration-200 hover:scale-[1.01]"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className={`p-3 rounded-xl shadow-sm ${
                    transaction.type === 'income' 
                      ? 'bg-gradient-to-br from-emerald-400 to-green-500 text-white' 
                      : 'bg-gradient-to-br from-rose-400 to-red-500 text-white'
                  }`}>
                    {transaction.type === 'income' ? (
                      <TrendingUp className="h-5 w-5" />
                    ) : (
                      <TrendingDown className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-lg">{transaction.description}</div>
                    <div className="text-sm text-muted-foreground">
                      {formatDate(transaction.date)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`font-bold text-xl ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeleteTransaction(transaction.id)}
                    className="h-9 w-9 text-red-500 hover:text-white hover:bg-red-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}