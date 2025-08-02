import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Assessment } from '../interface/interfaces';
import { RequestService } from '../services/request.service';
import { SnackbarService } from '../services/snackbar.service';
import { ApplicationService } from '../services/application.service';
import { TokenService } from '../services/token.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-assess-view',
  standalone: false,

  templateUrl: './assess-view.component.html',
  styleUrl: './assess-view.component.css',
})
export class AssessViewComponent implements OnInit {
  isLinear = true;
  // reviewedBy: string = '';
  application_id: number = 0;
  departmentId: string = '';

  firstFormGroup!: FormGroup;
  secondFormGroup!: FormGroup;
  thirdFormGroup!: FormGroup;
  fourthFormGroup!: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<AssessViewComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _formBuilder: FormBuilder,
    private requestService: RequestService,
    private snackbarService: SnackbarService,
    private tokenService: TokenService,
    private applicationService: ApplicationService,
    private router: Router
  ) {
    this.application_id = data.loan.application_id;
    this.departmentId = this.tokenService.userRoleToken(
      this.tokenService.decodeToken()
    );

    console.log(data);
  }

  ngOnInit(): void {
    this.firstFormGroup = this._formBuilder.group({
      loanApplicationForm: ['', Validators.required],
      authorizationToDeduct: ['', Validators.required],
      latestPaySlip: ['', Validators.required],
      photocopyDepEdId: ['', Validators.required],
      approvedAppointment: ['', Validators.required],
      proofCoTerminus: [''],
      othersSpecify: [''],
      letterOfRequest: ['', Validators.required],
      hospitalization: ['', Validators.required],
      medicalAbstract: ['', Validators.required],
      barangayCertificate: ['', Validators.required],
      reviewedBy: ['', Validators.required],
      reviewDate: [
        new Date().toISOString().substring(0, 16),
        Validators.required,
      ],
    });

    this.secondFormGroup = this._formBuilder.group({
      signedFilledLaf: ['', Validators.required],
      completeSupportingDocs: ['', Validators.required],
      authorizedSignatureLaf: ['', Validators.required],
      reviewedBy: ['', Validators.required],
      reviewDate: [
        new Date().toISOString().substring(0, 16),
        Validators.required,
      ],
    });
  }

  computeMonthlyAmortization(loan_amount: number, term: number) {
    const months = term * 12;

    const interest = loan_amount * term * 0.06;

    const total = interest + loan_amount;

    const monthlyAmortization = Number((total / months).toFixed(2));

    return monthlyAmortization;
  }

  computeNetTakeHomePay() {
    // const monthlyAmor = this.computeMonthlyAmortization()
  }

  closeDialog(): void {
    this.dialogRef.close();
  }

  confirmDialog(): void {
    const assessment: Assessment = {
      ...this.firstFormGroup.value,
      ...this.secondFormGroup.value,
      assessment_id: this.data?.assessment_id,
      application_id: this.application_id,
      department_id: this.departmentId,
    };

    this.dialogRef.close(assessment);

    console.log(assessment);

    this.requestService.assessLoanApplicationAdmin(assessment).subscribe({
      next: (res) => {
        console.log(res);

        if (res.success) {
          this.snackbarService.showSnackbar(
            'Assessed Loan Application Successfully!'
          );
          this.dialogRef.close(assessment);
        } else {
          this.snackbarService.showSnackbar(
            'Failed to assess loan application. Please try again.'
          );
        }
      },
      error: (err) => {
        console.error(err);
        this.snackbarService.showSnackbar(
          'An error occurred while assessing the application.'
        );
      },
    });
  }
}
