import { Component } from '@angular/core';
interface Expense {
  id: number;
  date: string;
  title: string;
  amount: number;
  category: 'food' | 'travel' | 'bills' | 'other';
}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  monthlyBudget = 5000;
  expenses: Expense[] = [
    { id: 1, date: '22 Dec', title: 'Groceries', amount: 100, category: 'food' },
    { id: 2, date: '23 Dec', title: 'Swiggy', amount: 150, category: 'food' },
    { id: 3, date: '24 Dec', title: 'Recharge', amount: 4000, category: 'bills' },
    { id: 4, date: '25 Dec', title: 'Auto Ride', amount: 120, category: 'travel' },
  ];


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
    this.expenses = [
      { id: 1, date: '22 Dec', title: 'Groceries', amount: 100, category: 'food' },
      { id: 2, date: '23 Dec', title: 'Swiggy', amount: 150, category: 'food' },
      { id: 3, date: '24 Dec', title: 'Recharge', amount: 4000, category: 'bills' },
      { id: 4, date: '25 Dec', title: 'Auto Ride', amount: 120, category: 'travel' },
    ];
  }

} 
