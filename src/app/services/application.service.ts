import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, forkJoin, Observable } from 'rxjs';
import { Assessment, BorrowersInformation, CoMakersInformation, LoanApplication, LoanDetails, MergedLoanApplicationDetails } from '../interface/interfaces';
import { API_URL } from '../constant';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  private _loanApplication = new BehaviorSubject<LoanApplication[]>([]);
  private _loanDetails = new BehaviorSubject<LoanDetails[]>([]);
  private _coMakersInformation = new BehaviorSubject<CoMakersInformation[]>([]);
  private _borrowersInformation = new BehaviorSubject<BorrowersInformation[]>([]);
  private _mergedLoanApplicationDetails = new BehaviorSubject<MergedLoanApplicationDetails[]>([]);
  private _assessmentForm = new BehaviorSubject<Assessment[]>([]);

  loanApplication$ = this._loanApplication.asObservable();
  loanDetails$ = this._loanDetails.asObservable();
  coMakersInformation$ = this._coMakersInformation.asObservable();
  borrowersInformation$ = this._borrowersInformation.asObservable();
  mergedLoanApplicationDetails$ = this._mergedLoanApplicationDetails.asObservable();
  assessmentForm$ = this._assessmentForm.asObservable();

  constructor(private http: HttpClient) {
    forkJoin({
      loanDetails: this.getLoanDetails()
    }).subscribe(({ loanDetails }) => {
      this._loanDetails.next(loanDetails);
    });
  }

  getLoanApplication(): Observable<LoanApplication[]> {
    return this.http.get<LoanApplication[]>(`${API_URL}/loanApplication`);
  }

  getAssessmentDetails(): Observable<Assessment[]> {
    return this.http.get<Assessment[]>(`${API_URL}/getAssessmentDetails`);
  }

  getAssessmentDetailsById(applicationId: number): Observable<Assessment[]> {
    return this.http.get<Assessment[]>(`${API_URL}/getAssessmentDetailsById/${applicationId}`);
  }

  getLoanDetails(): Observable<LoanDetails[]> {
    return this.http.get<LoanDetails[]>(`${API_URL}/loanDetails`);
  }

  getCoMakersInformation(): Observable<CoMakersInformation[]> {
    return this.http.get<CoMakersInformation[]>(`${API_URL}/coMakersInformation`);
  }

  getBorrowersInformation(): Observable<BorrowersInformation[]> {
    return this.http.get<BorrowersInformation[]>(`${API_URL}/borrowersInformation`);
  }

  getMergedLoanApplicationDetails(): Observable<MergedLoanApplicationDetails[]> {
    return this.http.get<MergedLoanApplicationDetails[]>(`${API_URL}/mergedLoanApplicationDetails`);
  }

  getCoMakersInformationById(applicationId: number): Observable<CoMakersInformation[]> {
    return this.http.get<CoMakersInformation[]>(`${API_URL}/coMakersInformationById/${applicationId}`);
  }

  getBorrowersInformationById(applicationId: number): Observable<BorrowersInformation[]> {
    return this.http.get<BorrowersInformation[]>(`${API_URL}/borrowersInformationById/${applicationId}`);
  }
  

  getLoanApplicationState() {
    return this._loanApplication.getValue();
  }

  getLoanDetailsState() {
    return this._loanDetails.getValue();
  }

  getCoMakersInformationState() {
    return this._coMakersInformation.getValue();
  }

  getBorrowersInformationState() {
    return this._borrowersInformation.getValue();
  }

  setLoanApplicationState(setLoanApplicationState: LoanApplication[]) {
    this._loanApplication.next(setLoanApplicationState);
  }

  setLoanDetailsState(setLoanDetailsState: LoanDetails[]) {
    this._loanDetails.next(setLoanDetailsState);
  }

  setCoMakersInformationState(setCoMakersInformationState: CoMakersInformation[]) {
    this._coMakersInformation.next(setCoMakersInformationState);
  }

  setBorrowersInformationState(setBorrowersInformationState: BorrowersInformation[]) {
    this._borrowersInformation.next(setBorrowersInformationState);
  }
}
