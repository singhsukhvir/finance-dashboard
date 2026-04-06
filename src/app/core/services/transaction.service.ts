import { Transaction } from './../../models/transaction';
import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private transactionsSignal = signal<Transaction[]>([
    { id: 1, date: '2026-04-01', amount: 7000, category: 'Salary', type: 'income' },
    { id: 2, date: '2026-04-02', amount: 1000, category: 'Food', type: 'expense' },
    { id: 3, date: '2026-04-03', amount: 2000, category: 'Shopping', type: 'expense' }
  ]);

  role = signal<'admin' | 'viewer'>('viewer');

  transactions = this.transactionsSignal.asReadonly();


  totalIncome = computed(() =>
    this.transactions()
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
  );


  totalExpense = computed(() =>
    this.transactions()
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );


  balance = computed(() =>
    this.totalIncome() - this.totalExpense()
  );

  addTransaction(tx: Transaction) {
    this.transactionsSignal.update(list => [...list, tx]);
  }

  deleteTransaction(id : number){
    this.transactionsSignal.update(list => list.filter(tx => tx.id !== id));
  }

  updateTransaction(updatedTx: Transaction) {
  this.transactionsSignal.update(list =>
    list.map(tx => tx.id === updatedTx.id ? updatedTx : tx)
  );
}

searchTerm = signal('');
filterType = signal<'all' | 'income' | 'expense'>('all');

sortBy = signal<'date' | 'amount' | ''>('');

filteredTransactions = computed(() => {

  let data = this.transactions();

  // 🔍 Search
  if (this.searchTerm()) {
    data = data.filter(t =>
      t.category.toLowerCase().includes(this.searchTerm().toLowerCase())
    );
  }

  // 🎯 Filter
  if (this.filterType() !== 'all') {
    data = data.filter(t => t.type === this.filterType());
  }

  // 🔃 Sorting
  if (this.sortBy() === 'amount') {
    data = [...data].sort((a, b) => a.amount - b.amount);
  }

  if (this.sortBy() === 'date') {
    data = [...data].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  return data;
});

// insight start

highestSpendingCategory = computed(() => {

  const expenses = this.transactions().filter(t => t.type === 'expense');

  const categoryMap: any = {};

  expenses.forEach(t => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  let maxCategory = '';
  let maxAmount = 0;

  for (let key in categoryMap) {
    if (categoryMap[key] > maxAmount) {
      maxAmount = categoryMap[key];
      maxCategory = key;
    }
  }

  return { category: maxCategory, amount: maxAmount };
});

monthlyComparison = computed(() => {

  const now = new Date();
  const currentMonth = now.getMonth();
  const lastMonth = currentMonth - 1;

  let currentTotal = 0;
  let lastTotal = 0;

  this.transactions().forEach(t => {
    const date = new Date(t.date);

    if (date.getMonth() === currentMonth && t.type === 'expense') {
      currentTotal += t.amount;
    }

    if (date.getMonth() === lastMonth && t.type === 'expense') {
      lastTotal += t.amount;
    }
  });

  const diff = currentTotal - lastTotal;

  return {
    current: currentTotal,
    last: lastTotal,
    diff
  };
});

insightMessage = computed(() => {

  const top = this.highestSpendingCategory();
  const monthly = this.monthlyComparison();

  if (!top.category) return 'No data available';

  let message = `You spend most on ${top.category}. `;

  if (monthly.diff > 0) {
    message += `Your spending increased by ₹${monthly.diff}.`;
  } else if (monthly.diff < 0) {
    message += `Good job! You saved ₹${Math.abs(monthly.diff)} this month.`;
  } else {
    message += `Your spending is same as last month.`;
  }

  return message;
});

// To change Mode

darkMode = signal(false);

toggleDarkMode() {
  this.darkMode.update(v => !v);
}


}
