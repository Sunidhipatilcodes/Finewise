import React, { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { ExpenseTracker } from './components/ExpenseTracker';
import { AIAdvisor } from './components/AIAdvisor';
import { GoalPlanner } from './components/GoalPlanner';
import { UserProfile, Expense } from './types';
import { LayoutDashboard, Receipt, MessageSquareText, Settings } from 'lucide-react';

function App() {
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('ww_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('ww_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'expenses' | 'advisor'>('dashboard');

  useEffect(() => {
    if (profile) localStorage.setItem('ww_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('ww_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (newExpense: Omit<Expense, 'id'>) => {
    const expense = { ...newExpense, id: crypto.randomUUID() };
    setExpenses(prev => [expense, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const resetApp = () => {
      localStorage.clear();
      setProfile(null);
      setExpenses([]);
  }

  if (!profile) {
    return <Onboarding onComplete={setProfile} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 z-50 flex justify-around p-3 pb-safe">
        <button onClick={() => setActiveTab('dashboard')} className={`p-2 rounded-xl flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400'}`}>
          <LayoutDashboard className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button onClick={() => setActiveTab('expenses')} className={`p-2 rounded-xl flex flex-col items-center gap-1 ${activeTab === 'expenses' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400'}`}>
          <Receipt className="w-6 h-6" />
          <span className="text-[10px] font-medium">Expenses</span>
        </button>
        <button onClick={() => setActiveTab('advisor')} className={`p-2 rounded-xl flex flex-col items-center gap-1 ${activeTab === 'advisor' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400'}`}>
          <MessageSquareText className="w-6 h-6" />
          <span className="text-[10px] font-medium">Advisor</span>
        </button>
      </div>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0 p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">W</div>
          <h1 className="text-xl font-bold text-slate-800">WealthWise</h1>
        </div>
        
        <nav className="space-y-2 flex-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'dashboard' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('expenses')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'expenses' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Receipt className="w-5 h-5" /> Transactions
          </button>
          <button 
            onClick={() => setActiveTab('advisor')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'advisor' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <MessageSquareText className="w-5 h-5" /> AI Advisor
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                    {profile.name[0].toUpperCase()}
                </div>
                <div>
                    <p className="text-sm font-medium text-slate-800">{profile.name}</p>
                    <p className="text-xs text-slate-500">Income: ₹{profile.monthlyIncome.toLocaleString()}</p>
                </div>
            </div>
            <button onClick={resetApp} className="w-full flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-rose-500 transition">
                <Settings className="w-3 h-3" /> Reset App
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 mb-16 md:mb-0 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto space-y-8">
            <header className="flex justify-between items-center md:hidden mb-4">
                 <h1 className="text-xl font-bold text-slate-800">WealthWise</h1>
                 <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                    {profile.name[0].toUpperCase()}
                </div>
            </header>

            {activeTab === 'dashboard' && (
                <>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">Financial Overview</h2>
                        <p className="text-slate-500">Track your cash flow and net balance.</p>
                    </div>
                    <Dashboard profile={profile} expenses={expenses} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <GoalPlanner monthlyIncome={profile.monthlyIncome} />
                        {/* Mini Recent Expenses for Dashboard */}
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Stats</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-600">Total Transactions</span>
                                    <span className="font-semibold">{expenses.length}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-600">Daily Average</span>
                                    <span className="font-semibold">
                                        ₹{expenses.length > 0 ? (expenses.reduce((a,b)=>a+b.amount,0) / 30).toFixed(0) : 0}
                                    </span>
                                </div>
                                <div className="pt-4 border-t border-slate-100">
                                    <button onClick={() => setActiveTab('expenses')} className="text-emerald-600 text-sm font-medium hover:underline">View All Details</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'expenses' && (
                <>
                     <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">Expense Management</h2>
                        <p className="text-slate-500">Log your daily spending and categorize transactions.</p>
                    </div>
                    <ExpenseTracker 
                        expenses={expenses} 
                        onAddExpense={handleAddExpense} 
                        onDeleteExpense={handleDeleteExpense} 
                    />
                </>
            )}

            {activeTab === 'advisor' && (
                <>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">Smart Advice</h2>
                        <p className="text-slate-500">AI-powered insights tailored to your income level.</p>
                    </div>
                    <AIAdvisor profile={profile} expenses={expenses} />
                    {/* Additional Context or Help Text */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                        <div className="p-4 bg-white rounded-lg border border-slate-100 shadow-sm">
                            <h4 className="font-bold text-slate-700 mb-2">For Students</h4>
                            <p className="text-sm text-slate-500">Focus on saving pocket money for gadgets or books. Learn the habit of tracking small amounts.</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg border border-slate-100 shadow-sm">
                            <h4 className="font-bold text-slate-700 mb-2">For Professionals</h4>
                            <p className="text-sm text-slate-500">Build an emergency fund of 6x your monthly expenses. Start SIPs early.</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg border border-slate-100 shadow-sm">
                            <h4 className="font-bold text-slate-700 mb-2">For High Earners</h4>
                            <p className="text-sm text-slate-500">Diversify into different asset classes. Review tax-saving instruments.</p>
                        </div>
                    </div>
                </>
            )}
        </div>
      </main>
    </div>
  );
}

export default App;
