import { Component } from '@angular/core';
interface Expense {
  id: number;
  date: string;
  title: string;
  amount: number;
  category: 'food' | 'travel' | 'bills' | 'shopping' | 'entertainment' | 'other';

}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  monthlyBudget = 20000;

  expenses: Expense[] = [
    { id: 1, date: '1 Aug', title: 'Daily Expense', amount: 545, category: 'other' },
    { id: 2, date: '2 Aug', title: 'Daily Expense', amount: 565, category: 'other' },
    { id: 3, date: '3 Aug', title: 'In Chandigarh', amount: 295, category: 'travel' },
    { id: 4, date: '4 Aug', title: 'Daily Expense', amount: 256, category: 'other' },
    { id: 5, date: '5 Aug', title: 'Daily Expense', amount: 160, category: 'other' },
    { id: 6, date: '6 Aug', title: 'Daily Expense', amount: 220, category: 'other' },
    { id: 7, date: '7 Aug', title: 'Daily Expense', amount: 230, category: 'other' },
    { id: 8, date: '8 Aug', title: 'Shankar paranthe, body wash', amount: 788, category: 'other' },
    { id: 9, date: '9 Aug', title: 'Daily Expense', amount: 335, category: 'other' },
    { id: 10, date: '10 Aug', title: 'Red tshirt for me and for Shiksha didi', amount: 948, category: 'shopping' },
    { id: 11, date: '11 Aug', title: 'Daily Expense', amount: 250, category: 'other' },
    { id: 12, date: '12 Aug', title: 'Daily Expense', amount: 305, category: 'other' },
    { id: 13, date: '13 Aug', title: 'Return to home', amount: 1390, category: 'travel' },
    { id: 14, date: '14 Aug', title: 'Besan laddoo', amount: 555, category: 'food' },
    { id: 15, date: '15 Aug', title: 'Cheese safale momo chowmin for home', amount: 400, category: 'food' },
    { id: 16, date: '16 Aug', title: 'Movie Batwara 1947', amount: 1927, category: 'entertainment' },
    { id: 17, date: '17 Aug', title: 'Daily Expense', amount: 120, category: 'other' },
    { id: 18, date: '18 Aug', title: 'Daily Expense', amount: 344, category: 'other' },
    { id: 19, date: '19 Aug', title: 'Blinkit sauce, facewash, fresh fries', amount: 1741, category: 'other' },
    { id: 21, date: '21 Aug', title: 'Mummy Airtel recharge', amount: 1134, category: 'bills' },
    { id: 22, date: '22 Aug', title: 'Junk food for wife and sisters', amount: 1511, category: 'food' },
    { id: 23, date: '23 Aug', title: 'Sharad cap for tehrwi and red chilli powder', amount: 437, category: 'other' },
    { id: 25, date: '25 Aug', title: 'Blinkit chips', amount: 359, category: 'food' },
    { id: 26, date: '26 Aug', title: 'Daily Expense', amount: 120, category: 'other' },
    { id: 27, date: '27 Aug', title: 'Coconut water for papa', amount: 570, category: 'food' },
    { id: 28, date: '28 Aug', title: 'Cap before tehrwi, mobile cases, charger, bathroom shelf', amount: 1732, category: 'shopping' },
    { id: 29, date: '29 Aug', title: 'Kurti for wife', amount: 375, category: 'shopping' },
    { id: 30, date: '30 Aug', title: 'Daily Expense', amount: 140, category: 'other' },
  ];

  private readonly initialExpenses = [...this.expenses];



  // Calculates total automatically from the array
  get totalSpent(): number {
    return this.expenses.reduce((sum, item) => sum + item.amount, 0);
  }

  get remainingBudget(): number {
    return this.monthlyBudget - this.totalSpent;
  }

  // Helpful for testing the @if empty state
  clearExpenses() {
    this.expenses = [];
  }

  resetSampleData() {
    this.expenses = [...this.initialExpenses];
  }


} 
