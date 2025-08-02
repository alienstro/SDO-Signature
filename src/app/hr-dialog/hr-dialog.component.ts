// hr-dialog.component.ts
import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApplicationService } from '../services/application.service';
import { BorrowersInformation } from '../interface/interfaces';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { RequestService } from '../services/request.service';

@Component({
  selector: 'app-hr-dialog',
  standalone: false,
  templateUrl: './hr-dialog.component.html',
  styleUrl: './hr-dialog.component.css',
})
export class HrDialogComponent {
  employmentStatus: string = '';
  netPay: number | null = null;
  payrollMonth: string = '';
  applicationId: number = 0;

  constructor(
    private dialogRef: DialogRef<HrDialogComponent>,
    private snackbar: MatSnackBar,
    private applicationService: ApplicationService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private requestService: RequestService
  ) {
    this.applicationId = data.application_id;
  }

  cancel() {
    this.dialogRef.close();
  }

  onSubmit() {
    if (this.isFormValid()) {
      console.log('Form submitted:', {
        employmentStatus: this.employmentStatus,
        netPay: this.netPay,
        payrollMonth: this.payrollMonth,
      });

      const data = {
        employmentStatus: this.employmentStatus,
        netPay: this.netPay,
        payrollMonth: this.payrollMonth,
        applicationId: this.applicationId
      };

      this.requestService.assessPersonnelBorrowers(data).subscribe({
        next: (res) => {
          console.log(res);

          if (res.success) {
            this.snackbar.open(
              'Assessed Loan Application Successfully!',
              'close',
              { duration: 3000 }
            );
            this.dialogRef.close();
          } else {
            this.snackbar.open(
              'Failed to assess loan application. Please try again.',
              'close',
              { duration: 3000 }
            );
          }
        },
        error: (err) => {
          console.error(err);
          this.snackbar.open(
            'An error occurred while assessing the application.',
            'close',
            { duration: 3000 }
          );
        },
      });
    } else {
      this.snackbar.open('Please fill in all required fields.', 'close', {
        duration: 3000,
      });
    }
  }

  onReset() {
    this.employmentStatus = '';
    this.netPay = null;
    this.payrollMonth = '';
  }

  private isFormValid(): boolean {
    return !!(this.employmentStatus && this.netPay && this.payrollMonth);
  }

  private getFormData() {
    return {
      employmentStatus: this.employmentStatus,
      netPay: this.netPay,
      payrollMonth: this.payrollMonth,
      submittedAt: new Date(),
    };
  }
}
