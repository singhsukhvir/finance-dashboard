import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { TransactionService } from 'src/app/core/services/transaction.service';
import { MatCardModule } from '@angular/material/card';

import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements AfterViewInit {

  @ViewChild('lineChart') lineChartRef!: ElementRef;
  @ViewChild('pieChart') pieChartRef!: ElementRef;

  constructor(public txService: TransactionService) {}

  ngAfterViewInit() {
    this.createLineChart();
    this.createPieChart();
  }

  // 📈 Line Chart
  createLineChart() {

    const data = this.txService.transactions();

    const labels = data.map(t => t.date);
    const amounts = data.map(t => t.amount);

    new Chart(this.lineChartRef.nativeElement, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Amount Trend',
            data: amounts
          }
        ]
      }
    });
  }

  // 🥧 Pie Chart
  createPieChart() {

    const data = this.txService.transactions();

    const categoryMap: any = {};

    data.forEach(t => {
      if (t.type === 'expense') {
        categoryMap[t.category] =
          (categoryMap[t.category] || 0) + t.amount;
      }
    });

    const labels = Object.keys(categoryMap);
    const values = Object.values(categoryMap);

    new Chart(this.pieChartRef.nativeElement, {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [
          {
            data: values
          }
        ]
      }
    });
  }
}
