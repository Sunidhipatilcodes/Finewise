export enum Category {
  HOUSING = 'Housing',
  FOOD = 'Food',
  TRANSPORT = 'Transport',
  EDUCATION = 'Education',
  ENTERTAINMENT = 'Entertainment',
  SHOPPING = 'Shopping',
  UTILITIES = 'Utilities',
  MISC = 'Miscellaneous'
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: Category;
  date: string;
}

export interface UserProfile {
  name: string;
  monthlyIncome: number;
  currency: string;
  hasOnboarded: boolean;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
}

export interface AIAdviceResponse {
  summary: string;
  savingsTip: string;
  investmentTip: string;
  alert?: string;
}
