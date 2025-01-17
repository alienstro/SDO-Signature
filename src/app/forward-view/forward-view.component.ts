import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { LoanDetails, SignatureDetails } from '../interface/interfaces';
import { MatSort } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { FormViewComponent } from '../form-view/form-view.component';
import { ApplicationService } from '../services/application.service';
import { AssessViewComponent } from '../assess-view/assess-view.component';
import { EndorseComponent } from '../endorse/endorse.component';
import { UserViewComponent } from '../user-view/user-view.component';
import { Router } from '@angular/router';
import { TokenService } from '../services/token.service';

@Component({
  selector: 'app-forward-view',
  templateUrl: './forward-view.component.html',
  styleUrl: './forward-view.component.css',
  standalone: false
})
export class ForwardViewComponent {
  loanDetails: LoanDetails[] = [];
  signatureDetails: SignatureDetails[] = [];
  mergedDetails: any[] = [];
  roleId!: string;

  dataSource: MatTableDataSource<LoanDetails> = new MatTableDataSource();

  constructor(
    public dialog: MatDialog,
    private applicationService: ApplicationService,
    private router: Router,
    private tokenService: TokenService) {
    this.roleId = this.tokenService.userRoleToken(this.tokenService.decodeToken());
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
    this.mergedDetails = this.loanDetails.map(loan => {
      const matchingSignature = this.signatureDetails.find(sig => sig.application_id === loan.application_id);
      return {
        ...loan,
        ...matchingSignature
      };
    });

    this.dataSource.data = this.mergedDetails;
  }


  ngOnInit(): void {
    this.applicationService.getLoanApplication();

    this.applicationService.loanDetails$.subscribe(loan => {
      this.loanDetails = loan;
      this.updateTableData(); 
    });

    this.applicationService.signatureDetails$.subscribe(signature => {
      this.signatureDetails = signature;
      this.updateTableData();
    });
  }


}
