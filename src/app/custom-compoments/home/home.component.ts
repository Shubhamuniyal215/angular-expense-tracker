import { Component } from '@angular/core';

type ExpenseCategory =
  | 'food'
  | 'groceries'
  | 'snacks'
  | 'shopping'
  | 'travel'
  | 'entertainment'
  | 'recharge'
  | 'personal-care'
  | 'household'
  | 'electronics'
  | 'beverages'
  | 'mixed'
  | 'uncategorized';

interface Expense {
  id: number;
  date: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  selectedMonth = 'August 2026';
  monthlyBudget = 5000;

  // Amounts are kept negative because that is how they appear in your sheet.
  // Exact transaction dates were not provided, so row numbers are used as labels.
  expenses: Expense[] = [
    { id: 1, date: 'Row 1', title: '', amount: -545, category: 'uncategorized' },
    { id: 2, date: 'Row 2', title: '', amount: -565, category: 'uncategorized' },
    { id: 3, date: 'Row 3', title: 'In Chandigarh', amount: -295, category: 'uncategorized' },
    { id: 4, date: 'Row 4', title: '', amount: -256, category: 'uncategorized' },
    { id: 5, date: 'Row 5', title: '', amount: -160, category: 'uncategorized' },
    { id: 6, date: 'Row 6', title: '', amount: -220, category: 'uncategorized' },
    { id: 7, date: 'Row 7', title: '', amount: -230, category: 'uncategorized' },
    { id: 8, date: 'Row 8', title: 'Shankar paranthe, body wash', amount: -788, category: 'mixed' },
    { id: 9, date: 'Row 9', title: '', amount: -335, category: 'uncategorized' },
    { id: 10, date: 'Row 10', title: 'Red T-shirt for me and Shiksha didi', amount: -948, category: 'shopping' },
    { id: 11, date: 'Row 11', title: '', amount: -250, category: 'uncategorized' },
    { id: 12, date: 'Row 12', title: '', amount: -305, category: 'uncategorized' },
    { id: 13, date: 'Row 13', title: 'Return to home', amount: -1390, category: 'travel' },
    { id: 14, date: 'Row 14', title: 'Besan laddoo', amount: -555, category: 'snacks' },
    { id: 15, date: 'Row 15', title: 'Cheese, safale, momo, chowmin for home', amount: -400, category: 'food' },
    { id: 16, date: 'Row 16', title: 'Movie Batwara 1947', amount: -1927, category: 'entertainment' },
    { id: 17, date: 'Row 17', title: '', amount: -120, category: 'uncategorized' },
    { id: 18, date: 'Row 18', title: '', amount: -344, category: 'uncategorized' },
    { id: 19, date: 'Row 19', title: 'Blinkit sauce, facewash, fresh fries', amount: -1741, category: 'mixed' },
    { id: 20, date: 'Row 20', title: '', amount: 0, category: 'uncategorized' },
    { id: 21, date: 'Row 21', title: 'Mummy Airtel recharge', amount: -1134, category: 'recharge' },
    { id: 22, date: 'Row 22', title: 'Junk food for wife and sisters', amount: -1511, category: 'food' },
    { id: 23, date: 'Row 23', title: 'Sharad cap for tehrwi and red chilli powder', amount: -437, category: 'mixed' },
    { id: 24, date: 'Row 24', title: '', amount: 0, category: 'uncategorized' },
    { id: 25, date: 'Row 25', title: 'Blinkit chips', amount: -359, category: 'snacks' },
    { id: 26, date: 'Row 26', title: '', amount: -120, category: 'uncategorized' },
    { id: 27, date: 'Row 27', title: 'Coconut water for papa', amount: -570, category: 'beverages' },
    { id: 28, date: 'Row 28', title: 'Cap, mobile cases, mobile charger, bathroom shelf', amount: -1732, category: 'mixed' },
    { id: 29, date: 'Row 29', title: 'Kurti for wife', amount: -375, category: 'shopping' },
    { id: 30, date: 'Row 30', title: '', amount: -140, category: 'uncategorized' }
  ];

  get totalSpent(): number {
    return this.expenses.reduce((sum, item) => sum + Math.abs(item.amount), 0);
  }

  get remainingBudget(): number {
    return this.monthlyBudget - this.totalSpent;
  }

  get categorizedCount(): number {
    return this.expenses.filter(item =>
      item.category !== 'uncategorized' && item.category !== 'mixed'
    ).length;
  }

  getCategoryLabel(category: ExpenseCategory): string {
    const labels: Record<ExpenseCategory, string> = {
      food: '🍔 Food & Dining',
      groceries: '🛒 Groceries',
      snacks: '🍿 Snacks & Sweets',
      shopping: '👕 Shopping',
      travel: '🚆 Travel',
      entertainment: '🎬 Entertainment',
      recharge: '📱 Mobile & Recharge',
      'personal-care': '🧴 Personal Care',
      household: '🏠 Household',
      electronics: '🔌 Electronics',
      beverages: '🥤 Beverages',
      mixed: '🧾 Mixed Purchase',
      uncategorized: '❓ Uncategorized'
    };

    return labels[category];
  }

  clearExpenses(): void {
    this.expenses = [];
  }

  resetSampleData(): void {
    // Restore the August 2026 data displayed in this component.
    this.expenses = AUGUST_2026_EXPENSES.map(expense => ({ ...expense }));
  }
}

// Kept separate so the reset button can restore the original August list.
const AUGUST_2026_EXPENSES: Expense[] = [
  { id: 1, date: 'Row 1', title: '', amount: -545, category: 'uncategorized' },
  { id: 2, date: 'Row 2', title: '', amount: -565, category: 'uncategorized' },
  { id: 3, date: 'Row 3', title: 'In Chandigarh', amount: -295, category: 'uncategorized' },
  { id: 4, date: 'Row 4', title: '', amount: -256, category: 'uncategorized' },
  { id: 5, date: 'Row 5', title: '', amount: -160, category: 'uncategorized' },
  { id: 6, date: 'Row 6', title: '', amount: -220, category: 'uncategorized' },
  { id: 7, date: 'Row 7', title: '', amount: -230, category: 'uncategorized' },
  { id: 8, date: 'Row 8', title: 'Shankar paranthe, body wash', amount: -788, category: 'mixed' },
  { id: 9, date: 'Row 9', title: '', amount: -335, category: 'uncategorized' },
  { id: 10, date: 'Row 10', title: 'Red T-shirt for me and Shiksha didi', amount: -948, category: 'shopping' },
  { id: 11, date: 'Row 11', title: '', amount: -250, category: 'uncategorized' },
  { id: 12, date: 'Row 12', title: '', amount: -305, category: 'uncategorized' },
  { id: 13, date: 'Row 13', title: 'Return to home', amount: -1390, category: 'travel' },
  { id: 14, date: 'Row 14', title: 'Besan laddoo', amount: -555, category: 'snacks' },
  { id: 15, date: 'Row 15', title: 'Cheese, safale, momo, chowmin for home', amount: -400, category: 'food' },
  { id: 16, date: 'Row 16', title: 'Movie Batwara 1947', amount: -1927, category: 'entertainment' },
  { id: 17, date: 'Row 17', title: '', amount: -120, category: 'uncategorized' },
  { id: 18, date: 'Row 18', title: '', amount: -344, category: 'uncategorized' },
  { id: 19, date: 'Row 19', title: 'Blinkit sauce, facewash, fresh fries', amount: -1741, category: 'mixed' },
  { id: 20, date: 'Row 20', title: '', amount: 0, category: 'uncategorized' },
  { id: 21, date: 'Row 21', title: 'Mummy Airtel recharge', amount: -1134, category: 'recharge' },
  { id: 22, date: 'Row 22', title: 'Junk food for wife and sisters', amount: -1511, category: 'food' },
  { id: 23, date: 'Row 23', title: 'Sharad cap for tehrwi and red chilli powder', amount: -437, category: 'mixed' },
  { id: 24, date: 'Row 24', title: '', amount: 0, category: 'uncategorized' },
  { id: 25, date: 'Row 25', title: 'Blinkit chips', amount: -359, category: 'snacks' },
  { id: 26, date: 'Row 26', title: '', amount: -120, category: 'uncategorized' },
  { id: 27, date: 'Row 27', title: 'Coconut water for papa', amount: -570, category: 'beverages' },
  { id: 28, date: 'Row 28', title: 'Cap, mobile cases, mobile charger, bathroom shelf', amount: -1732, category: 'mixed' },
  { id: 29, date: 'Row 29', title: 'Kurti for wife', amount: -375, category: 'shopping' },
  { id: 30, date: 'Row 30', title: '', amount: -140, category: 'uncategorized' },
];
