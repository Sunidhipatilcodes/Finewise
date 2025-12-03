import React, { useState } from 'react';
import { Expense, Category } from '../types';
import { Plus, Trash2, ShoppingBag, Home, Coffee, Book, Bus, Zap } from 'lucide-react';

interface ExpenseTrackerProps {
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
}

const CategoryIcon: React.FC<{ category: Category }> = ({ category }) => {
  switch (category) {
    case Category.HOUSING: return <Home className="w-5 h-5 text-blue-500" />;
    case Category.FOOD: return <Coffee className="w-5 h-5 text-orange-500" />;
    case Category.TRANSPORT: return <Bus className="w-5 h-5 text-indigo-500" />;
    case Category.EDUCATION: return <Book className="w-5 h-5 text-yellow-600" />;
    case Category.UTILITIES: return <Zap className="w-5 h-5 text-yellow-400" />;
    default: return <ShoppingBag className="w-5 h-5 text-slate-500" />;
  }
};

export const ExpenseTracker: React.FC<ExpenseTrackerProps> = ({ expenses, onAddExpense, onDeleteExpense }) => {
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>(Category.FOOD);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !name) return;

    onAddExpense({
      name,
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString()
    });
    setAmount('');
    setName('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Add Expense Form */}
      <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md h-fit">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Add Expense</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Description</label>
            <input
              type="text"
              placeholder="e.g. Lunch, Bus Ticket"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Amount (₹)</label>
            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value as Category)}
              className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {Object.values(Category).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-800 text-white p-3 rounded-lg font-medium hover:bg-slate-700 transition flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" /> Add Expense
          </button>
        </form>
      </div>

      {/* Expense List */}
      <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md overflow-hidden">
         <h3 className="text-xl font-bold text-slate-800 mb-4">Recent Transactions</h3>
         <div className="overflow-y-auto max-h-[500px]">
           {expenses.length === 0 ? (
             <div className="text-center py-10 text-slate-400">
               <p>No expenses added yet.</p>
             </div>
           ) : (
             <div className="space-y-3">
               {expenses.map(expense => (
                 <div key={expense.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition group">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-white rounded-full shadow-sm">
                        <CategoryIcon category={expense.category} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-700">{expense.name}</p>
                        <p className="text-xs text-slate-500">{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-rose-500">- ₹{expense.amount.toLocaleString()}</span>
                      <button 
                        onClick={() => onDeleteExpense(expense.id)}
                        className="text-slate-300 hover:text-rose-500 transition opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                 </div>
               ))}
             </div>
           )}
         </div>
      </div>
    </div>
  );
};
