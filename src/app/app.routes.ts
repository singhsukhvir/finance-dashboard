import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { ChartComponent } from './shared/components/chart/chart/chart.component';
import { InsightsComponent } from './features/insights/insights/insights.component';
import { TransactionsComponent } from './features/transactions/transactions/transactions.component';

export const routes: Routes = [
  {
    path : '', component: DashboardComponent
  },
  {
    path : 'insight', component : InsightsComponent
  },
  {
    path: 'transactions', component : TransactionsComponent
  }
];
