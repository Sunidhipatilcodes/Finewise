import React, { useState } from 'react';
import { Target, Calendar } from 'lucide-react';
import { getGoalAdvice } from '../services/geminiService';

interface GoalPlannerProps {
    monthlyIncome: number;
}

export const GoalPlanner: React.FC<GoalPlannerProps> = ({ monthlyIncome }) => {
    const [goalName, setGoalName] = useState('');
    const [amount, setAmount] = useState('');
    const [advice, setAdvice] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCalculate = async () => {
        if(!goalName || !amount) return;
        setLoading(true);
        const adviceText = await getGoalAdvice(goalName, parseFloat(amount), monthlyIncome);
        setAdvice(adviceText);
        setLoading(false);
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-100 p-2 rounded-full">
                    <Target className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Goal Planner</h3>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm text-slate-600 mb-1">I want to buy/save for:</label>
                    <input 
                        type="text" 
                        value={goalName}
                        onChange={(e) => setGoalName(e.target.value)}
                        placeholder="e.g. New Phone, Vacation, Bike"
                        className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm text-slate-600 mb-1">Cost (₹):</label>
                    <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="e.g. 20000"
                        className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                </div>

                <button 
                    onClick={handleCalculate}
                    disabled={loading || !amount || !goalName}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium transition disabled:opacity-50 flex justify-center items-center gap-2"
                >
                    {loading ? "Analyzing..." : "Plan My Goal"} <Calendar className="w-4 h-4" />
                </button>

                {advice && (
                    <div className="mt-4 p-4 bg-purple-50 border border-purple-100 rounded-lg text-purple-800 text-sm">
                        <span className="font-bold">Advice: </span> {advice}
                    </div>
                )}
            </div>
        </div>
    )
}
