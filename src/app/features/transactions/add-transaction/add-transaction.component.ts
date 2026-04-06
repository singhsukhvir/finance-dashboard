import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-add-transaction',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatSelectModule, MatButtonModule, MatFormFieldModule],
  templateUrl: './add-transaction.component.html',
  styleUrls: ['./add-transaction.component.scss']
})
export class AddTransactionComponent {

  form = this.fb.group({
    date : [''],
    amount : [0],
    category : [''],
    type : ['expense']
  });

  constructor(private fb : FormBuilder, public dialogRef : MatDialogRef<AddTransactionComponent>, @Inject(MAT_DIALOG_DATA) public data: any){
     if (data) {
    this.form.patchValue(data);
  }
  }

  submit(){
    this.dialogRef.close(this.form.value);
  }

}
