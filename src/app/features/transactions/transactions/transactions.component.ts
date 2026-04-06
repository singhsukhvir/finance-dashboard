import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table'
import { TransactionService } from 'src/app/core/services/transaction.service';
import { MatButtonModule } from "@angular/material/button";
import { AddTransactionComponent } from '../add-transaction/add-transaction.component';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSelectChange } from '@angular/material/select';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatFormFieldModule, MatInputModule,
    MatSelectModule
  ],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent {

  displayedColumns = ['date', 'amount', 'category', 'type', 'actions'];

  constructor(public txService : TransactionService, private dialog : MatDialog){


  }

  deleteTransaction(id : number){
    this.txService.deleteTransaction(id);
  }

  editTransaction(tx : any){
      const dialogRef = this.dialog.open(AddTransactionComponent, {
        data : tx
      });

      dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.txService.updateTransaction({
        ...result,
        id: tx.id
      });
    }
  });
  }

  // 🔍 SEARCH
  onSearch(event: any) {
    this.txService.searchTerm.set(event.target.value);
  }

  // 🎯 FILTER (IMPORTANT)
  onFilterChange(event: MatSelectChange) {
    this.txService.filterType.set(event.value);
  }

  onSort(event : any){
      this.txService.sortBy.set(event.value);
  }
}
