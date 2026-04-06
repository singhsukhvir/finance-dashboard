import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatDialogModule }  from '@angular/material/dialog';
import { TransactionService } from './core/services/transaction.service';
import { AddTransactionComponent } from './features/transactions/add-transaction/add-transaction.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, MatFormFieldModule, MatSelectModule, MatButtonModule,
    MatToolbarModule, RouterLink, MatSidenavModule, MatDialogModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'finance-dashboard';

  constructor(public txService : TransactionService, private dialog : MatDialog){

  }

  onRoleChange(event : MatSelectChange){
    this.txService.role.set(event.value);
  }

  openAddDialog(){
      const dialogRef = this.dialog.open(AddTransactionComponent);
      dialogRef.afterClosed().subscribe(result => {
        if(result){
            const newTx = {
              ...result,
              id : Date.now()
            };
            this.txService.addTransaction(newTx);
        }
      });
  }

  toggleDarkMode() {
  this.txService.toggleDarkMode();
}

}
