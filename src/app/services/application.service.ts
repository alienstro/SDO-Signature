import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, forkJoin, Observable } from 'rxjs';
import { Applicant, Assessment, BorrowersInformation, CoMakersInformation, Documents, LoanApplication, LoanDetails, MergedLoanApplicationDetails, SignatureDetails } from '../interface/interfaces';
import { API_URL } from '../constant';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  departmentId!: string;


  private _loanApplication = new BehaviorSubject<LoanApplication[]>([]);
  private _loanDetails = new BehaviorSubject<LoanDetails[]>([]);
  private _coMakersInformation = new BehaviorSubject<CoMakersInformation[]>([]);
  private _borrowersInformation = new BehaviorSubject<BorrowersInformation[]>([]);
  private _mergedLoanApplicationDetails = new BehaviorSubject<MergedLoanApplicationDetails[]>([]);
  private _assessmentForm = new BehaviorSubject<Assessment[]>([]);
  private _signatureDetails = new BehaviorSubject<SignatureDetails[]>([]);

  loanApplication$ = this._loanApplication.asObservable();
  loanDetails$ = this._loanDetails.asObservable();
  coMakersInformation$ = this._coMakersInformation.asObservable();
  borrowersInformation$ = this._borrowersInformation.asObservable();
  mergedLoanApplicationDetails$ = this._mergedLoanApplicationDetails.asObservable();
  assessmentForm$ = this._assessmentForm.asObservable();
  signatureDetails$ = this._signatureDetails.asObservable();

  constructor(private http: HttpClient, private tokenService: TokenService) {
    this.departmentId = this.tokenService.userRoleToken(this.tokenService.decodeToken());
    // forkJoin({
    //   loanDetails: this.getLoanDetails(this.departmentId),
    //   signatureDetails: this.getSignatureDetails()
    // }).subscribe(({ loanDetails, signatureDetails }) => {
    //   this._loanDetails.next(loanDetails);
    //   this._signatureDetails.next(signatureDetails);
    // });
  }

  private readonly API_URL = `${API_URL}/loanApplication`

  /// GET BY URL

  getLoanApplication(): Observable<LoanApplication[]> {
    return this.http.get<LoanApplication[]>(`${this.API_URL}/loanApplication`);
  }

  getAssessmentDetails(): Observable<Assessment[]> {
    return this.http.get<Assessment[]>(`${this.API_URL}/getAssessmentDetails`);
  }

  getLoanDetails(departmentId: string): Observable<LoanDetails[]> {
    return this.http.get<LoanDetails[]>(`${this.API_URL}/getLoanDetailsSignature/${departmentId}`);
  }

  getCoMakersInformation(): Observable<CoMakersInformation[]> {
    return this.http.get<CoMakersInformation[]>(`${this.API_URL}/coMakersInformation`);
  }

  getBorrowersInformation(): Observable<BorrowersInformation[]> {
    return this.http.get<BorrowersInformation[]>(`${this.API_URL}/borrowersInformation`);
  }

  getMergedLoanApplicationDetails(): Observable<MergedLoanApplicationDetails[]> {
    return this.http.get<MergedLoanApplicationDetails[]>(`${this.API_URL}/mergedLoanApplicationDetails`);
  }

  getSignatureDetails(): Observable<SignatureDetails[]> {
    return this.http.get<SignatureDetails[]>(`${this.API_URL}/getSignatureDetails`);
  }

  getSignatureDetailsByApplicationId(application_id: number): Observable<SignatureDetails[]> {
    return this.http.get<SignatureDetails[]>(`${this.API_URL}/getSignatureDetailsApplicationId/${application_id}`);
  }

  getDocumentsByApplicationId(application_id: number):Observable<Documents[]> {
    return this.http.get<Documents[]>(`${this.API_URL}/getDocuments/${application_id}`);
  }


  /// GET DATA BY ID

  getAssessmentDetailsById(applicationId: number): Observable<Assessment[]> {
    return this.http.get<Assessment[]>(`${this.API_URL}/getAssessmentDetailsById/${applicationId}`);
  }

  getStaffDetailsById(staff_id: number): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/staffUser/${staff_id}`);
  }

  getCoMakersInformationById(applicationId: number): Observable<CoMakersInformation[]> {
    return this.http.get<CoMakersInformation[]>(`${this.API_URL}/coMakersInformationById/${applicationId}`);
  }

  getBorrowersInformationById(applicationId: number): Observable<BorrowersInformation[]> {
    return this.http.get<BorrowersInformation[]>(`${this.API_URL}/borrowersInformationById/${applicationId}`);
  }

  getLoanApplicantById(applicantId: number): Observable<Applicant[]> {
    return this.http.get<Applicant[]>(`${this.API_URL}/getApplicant/${applicantId}`);
  }

  getLoanDetailsById(applicationId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/getLoanDetailsById/${applicationId}`
    );
  }

  /// GET DATA IN THE STATE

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

  getSignatureDetailsState() {
    return this._signatureDetails.getValue();
  }

  /// SET NEW DATA TO STATE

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

  setSignatureDetailsState(setSignatureDetailsState: SignatureDetails[]) {
    this._signatureDetails.next(setSignatureDetailsState);
  }

  /// UPDATE DATA

  updateSignatureDetails(signature: string, application_id: number, department_id: string): void {

    const currentSignatureDetails = this._signatureDetails.getValue();

    console.log(currentSignatureDetails);

    const index = currentSignatureDetails.findIndex(sig => sig.application_id === application_id);

    console.log(index);

    const departmentId = parseInt(department_id)

    if (departmentId === 4) {
      if (index !== -1) {
        currentSignatureDetails[index] = {
          ...currentSignatureDetails[index],
          signature_hr: signature
        };
      } else {
        console.log("Error Updating Signature Details")
      }

    } else if (departmentId === 5) {
      if (index !== -1) {
        currentSignatureDetails[index] = {
          ...currentSignatureDetails[index],
          signature_admin: signature
        };
      } else {
        console.log("Error Updating Signature Details")
      }

    } else if (departmentId === 6) {
      if (index !== -1) {
        currentSignatureDetails[index] = {
          ...currentSignatureDetails[index],
          signature_legal: signature
        };
      } else {
        console.log("Error Updating Signature Details")
      }

    }

    this._signatureDetails.next([...currentSignatureDetails]);
  }

}
