import React from 'react';
import { UserProfile, Expense, Category } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { IndianRupee, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

interface DashboardProps {
  profile: UserProfile;
  expenses: Expense[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#d0ed57'];

export const Dashboard: React.FC<DashboardProps> = ({ profile, expenses }) => {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = profile.monthlyIncome - totalExpenses;
  const savingsRate = ((remaining / profile.monthlyIncome) * 100).toFixed(1);

  // Data for Pie Chart
  const categoryData = expenses.reduce((acc, curr) => {
    const existing = acc.find(item => item.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  // Data for Bar Chart
  const barData = [
    { name: 'Income', amount: profile.monthlyIncome },
    { name: 'Expenses', amount: totalExpenses },
    { name: 'Savings', amount: Math.max(0, remaining) },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-500 rounded-xl p-6 text-white shadow-lg shadow-emerald-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-full">
               <IndianRupee className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-emerald-100 text-sm font-medium">Income</p>
              <h3 className="text-2xl font-bold">₹{profile.monthlyIncome.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div className="bg-rose-500 rounded-xl p-6 text-white shadow-lg shadow-rose-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-full">
               <TrendingDown className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-rose-100 text-sm font-medium">Expenses</p>
              <h3 className="text-2xl font-bold">₹{totalExpenses.toLocaleString()}</h3>
            </div>
          </div>
        </div>

        <div className="bg-blue-600 rounded-xl p-6 text-white shadow-lg shadow-blue-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-full">
               <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-blue-100 text-sm font-medium">Remaining Balance</p>
              <h3 className="text-2xl font-bold">₹{remaining.toLocaleString()}</h3>
              <p className="text-xs text-blue-200 mt-1">{savingsRate}% saved</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Breakdown Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md h-[400px]">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Expense Breakdown</h3>
          {expenses.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400">
              No data to display
            </div>
          )}
        </div>

        {/* Comparison Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md h-[400px]">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Financial Overview</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(value: number) => `₹${value.toLocaleString()}`} />
              <Bar dataKey="amount" fill="#10b981" radius={[8, 8, 0, 0]}>
                 {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 1 ? '#f43f5e' : index === 2 ? '#3b82f6' : '#10b981'} />
                 ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
