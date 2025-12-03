import React, { useState, useEffect } from 'react';
import { UserProfile, Expense, AIAdviceResponse } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { Bot, Lightbulb, TrendingUp, AlertTriangle, RefreshCw } from 'lucide-react';

interface AIAdvisorProps {
  profile: UserProfile;
  expenses: Expense[];
}

export const AIAdvisor: React.FC<AIAdvisorProps> = ({ profile, expenses }) => {
  const [advice, setAdvice] = useState<AIAdviceResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAdvice = async () => {
    setLoading(true);
    const data = await getFinancialAdvice(profile, expenses);
    setAdvice(data);
    setLoading(false);
  };

  useEffect(() => {
    // Initial fetch if we have some data, but prevent infinite loops
    if (expenses.length > 0 && !advice) {
      fetchAdvice();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-xl p-6 text-white shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-lg">
            <Bot className="w-8 h-8 text-indigo-300" />
          </div>
          <div>
             <h2 className="text-xl font-bold">WealthWise AI Advisor</h2>
             <p className="text-indigo-200 text-sm">Personalized financial guidance</p>
          </div>
        </div>
        <button 
          onClick={fetchAdvice}
          disabled={loading}
          className="p-2 hover:bg-white/10 rounded-full transition disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {!advice && !loading && (
        <div className="text-center py-8 text-indigo-300 bg-white/5 rounded-lg border border-white/10">
          <p>Add some expenses to generate an AI analysis of your finances.</p>
        </div>
      )}

      {loading && (
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-white/10 rounded w-3/4"></div>
          <div className="h-4 bg-white/10 rounded w-1/2"></div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="h-24 bg-white/10 rounded"></div>
            <div className="h-24 bg-white/10 rounded"></div>
          </div>
        </div>
      )}

      {advice && !loading && (
        <div className="space-y-6 animate-fade-in">
          {/* Main Summary */}
          <div className="bg-white/10 p-4 rounded-lg border border-white/10">
            <p className="text-lg leading-relaxed font-light">{advice.summary}</p>
          </div>

          {/* Tips Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Savings Tip */}
            <div className="bg-emerald-500/20 border border-emerald-500/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2 text-emerald-300">
                <Lightbulb className="w-5 h-5" />
                <h4 className="font-semibold uppercase text-xs tracking-wider">Saving Strategy</h4>
              </div>
              <p className="text-sm">{advice.savingsTip}</p>
            </div>

            {/* Investment Tip */}
            <div className="bg-blue-500/20 border border-blue-500/30 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2 text-blue-300">
                <TrendingUp className="w-5 h-5" />
                <h4 className="font-semibold uppercase text-xs tracking-wider">Growth & Investment</h4>
              </div>
              <p className="text-sm">{advice.investmentTip}</p>
            </div>
          </div>

          {/* Alert Section (Conditional) */}
          {advice.alert && (
            <div className="bg-rose-500/20 border border-rose-500/30 p-4 rounded-lg flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-rose-300 text-sm mb-1">Attention Needed</h4>
                <p className="text-sm text-rose-100">{advice.alert}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
