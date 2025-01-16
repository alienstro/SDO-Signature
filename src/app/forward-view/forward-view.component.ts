import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { LoanDetails } from '../interface/interfaces';
import { MatSort } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { FormViewComponent } from '../form-view/form-view.component';
import { ApplicationService } from '../services/application.service';
import { AssessViewComponent } from '../assess-view/assess-view.component';
import { EndorseComponent } from '../endorse/endorse.component';
import { UserViewComponent } from '../user-view/user-view.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forward-view',
  templateUrl: './forward-view.component.html',
  styleUrl: './forward-view.component.css',
  standalone: false
})
export class ForwardViewComponent {
  loanDetails: LoanDetails[] = [];

  dataSource: MatTableDataSource<LoanDetails> = new MatTableDataSource();

  constructor(public dialog: MatDialog, private applicationService: ApplicationService, private router: Router) {

  }

  displayedColumns: string[] = ['loan_details_id', 'last_name', 'first_name', 'middle_name', 'loan_amount', 'type_of_loan', 'purpose', 'date_submitted', 'action', 'status'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  openView(loan: LoanDetails): void {
    this.router.navigate(['/user-view'], { state: { loanDetails: loan } });
  }

  openFormDetails(loan: LoanDetails): void {
    this.dialog.open(FormViewComponent, { width: '90rem', maxWidth: '90rem', height: '55rem', data: { loan: loan } })
  }

  openAssessmentForm(loan: LoanDetails): void {
    this.dialog.open(AssessViewComponent, { width: '90rem', maxWidth: '90rem', height: '55rem', data: { loan: loan } })
  }

  openEndorse(loan: LoanDetails): void {
    this.dialog.open(EndorseComponent, { width: '50rem', maxWidth: '50rem', height: '21.5rem', data: { loan: loan } })
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  updateTableData() {
    const loanDetails = this.loanDetails.map(loan => ({
      loan_details_id: loan.loan_details_id,
      loan_amount: loan.loan_amount,
      type_of_loan: loan.type_of_loan,
      term: loan.term,
      loan_application_number: loan.loan_application_number,
      purpose: loan.purpose,
      borrowers_agreement: loan.borrowers_agreement,
      co_makers_agreement: loan.co_makers_agreement,
      applicant_id: loan.applicant_id,
      application_id: loan.application_id,
      last_name: loan.last_name,
      first_name: loan.first_name,
      middle_name: loan.middle_name,
      date_submitted: loan.date_submitted
    }))

    this.dataSource.data = loanDetails
  }

  ngOnInit(): void {
    this.applicationService.getLoanApplication();

    this.applicationService.loanDetails$.subscribe(loan => {
      this.loanDetails = loan;
      this.updateTableData();
    })
  }


}
