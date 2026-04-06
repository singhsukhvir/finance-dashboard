import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from 'src/app/core/services/transaction.service';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-insights',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './insights.component.html',
  styleUrls: ['./insights.component.scss']
})
export class InsightsComponent {

  constructor(public txService: TransactionService) {}

}
