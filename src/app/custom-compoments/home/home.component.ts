import { NgClass } from '@angular/common';
import { Component, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';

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

// Kept separate so the reset button can restore the original August list.
const AUGUST_2026_EXPENSES: Expense[] = [

  { id: 8, date: 'August 8', title: 'Shankar paranthe, body wash', amount: -788, category: 'mixed' },
  { id: 10, date: 'August 10', title: 'Red T-shirt for me and Shiksha didi', amount: -948, category: 'shopping' },
  { id: 13, date: 'August 13', title: 'Return to home', amount: -1390, category: 'travel' },
  { id: 14, date: 'August 14', title: 'Besan laddoo', amount: -555, category: 'snacks' },
  { id: 15, date: 'August 15', title: 'Cheese, safale, momo, chowmin for home', amount: -400, category: 'food' },
  { id: 16, date: 'August 16', title: 'Movie Batwara 1947', amount: -1927, category: 'entertainment' },
  { id: 19, date: 'August 19', title: 'Blinkit sauce, facewash, fresh fries', amount: -1741, category: 'mixed' },
  { id: 21, date: 'August 21', title: 'Mummy Airtel recharge', amount: -1134, category: 'recharge' },
  { id: 22, date: 'August 22', title: 'Junk food for wife and sisters', amount: -1511, category: 'food' },
  { id: 23, date: 'August 23', title: 'Sharad cap for tehrwi and red chilli powder', amount: -437, category: 'mixed' },
  { id: 25, date: 'August 25', title: 'Blinkit chips', amount: -359, category: 'snacks' },
  { id: 27, date: 'August 27', title: 'Coconut water for papa', amount: -570, category: 'beverages' },
  { id: 28, date: 'August 28', title: 'Cap, mobile cases, mobile charger, bathroom shelf', amount: -1732, category: 'mixed' },
  { id: 29, date: 'August 29', title: 'Kurti for wife', amount: -375, category: 'shopping' },
];

@Component({
  selector: 'app-home',
  imports: [FormsModule, NgClass],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {


  constructor() {
    effect(() => {
      // console.log('Total spent:', this.totalSpent());
      // console.log('Remaining budget:', this.remainingBudget());
      // console.log('searchQuery', this.searchQueryFun(this.searchQuery()));

    });
    effect(() => {
      // console.log('Total spent:', this.totalSpent());
      // console.log('Remaining budget:', this.remainingBudget());
      // console.log('searchQuery', this.searchQuery());
    });
    // this.count = signal(10);
  }
  selectedMonth = 'August 2026';
  monthlyBudget = signal(20000);
  searchQuery = signal("");

  // Amounts are kept negative because that is how they appear in your sheet.
  // Exact transaction dates were not provided, so row numbers are used as labels.
  expenses = signal<Expense[]>(AUGUST_2026_EXPENSES.map(expense => ({ ...expense })));
  expensesAll = signal<Expense[]>(AUGUST_2026_EXPENSES.map(expense => ({ ...expense })));


  // get totalSpent(): number {
  //   return this.expenses().reduce((sum, item) => sum + Math.abs(item.amount), 0);
  // }
  totalSpent = computed(() => this.expenses().reduce((sum, item) => sum + Math.abs(item.amount), 0));

  // get remainingBudget(): number {
  //   return this.monthlyBudget() - this.totalSpent();
  // }
  remainingBudget = computed(() => this.monthlyBudget() - this.totalSpent());

  get categorizedCount(): number {
    return this.expenses().filter(item =>
      item.category !== 'uncategorized' && item.category !== 'mixed'
    ).length;
  }

  search() {
    if (this.searchQuery().trim() === "") {
      this.expenses.set(AUGUST_2026_EXPENSES.map(expense => ({ ...expense })));
      return;
    }
    console.log('searchQuery', this.searchQuery());
    const query = this.searchQuery();
    this.expenses.set(this.expensesAll().filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase())));


  }

  clearSearch() {
    this.searchQuery.set("");
    this.expenses.set(AUGUST_2026_EXPENSES.map(expense => ({ ...expense })));
  }

  formatAmount(amount: number): number {
    return Math.abs(amount);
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
    this.expenses = signal([]);
  }

  resetSampleData(): void {
    // Restore the August 2026 data displayed in this component.
    this.expenses = signal(AUGUST_2026_EXPENSES.map(expense => ({ ...expense })));
  }


  //test
  // count = signal(10);
  // property = 10;
}


