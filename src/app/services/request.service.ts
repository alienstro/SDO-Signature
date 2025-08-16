import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../constant';
interface LoginResponse {
  token: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class RequestService {
  constructor(private http: HttpClient) {}

  login(data: LoginRequest) {
    return this.http.post<LoginResponse>(API_URL + 'login', data);
  }

  // updateApprovalOSDS(data: any): Observable<any> {
  //   console.log(data);
  //   return this.http.patch(`${API_URL}` + `updateApprovalOSDS`, data);
  // }

  submitSignatureHR(data: any): Observable<any> {
    return this.http.post(`${API_URL}/loanApplication/submitSignatureHR`, data);
  }

  submitSignatureAdmin(data: any): Observable<any> {
    return this.http.post(
      `${API_URL}/loanApplication/submitSignatureAdmin`,
      data
    );
  }

  submitSignatureLegal(data: any): Observable<any> {
    return this.http.post(
      `${API_URL}/loanApplication/submitSignatureLegal`,
      data
    );
  }

  rejectApprovalApplication(data: any): Observable<any> {
    console.log(data);
    return this.http.post(`${API_URL}` + `/loanApplication/rejectApplicationOffice`, data);
  }

  assessLoanApplicationAdmin(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      `${API_URL}/loanApplication/assessLoanApplicationAdmin`,
      data,
      { headers }
    );
  }

  assessPersonnelBorrowers(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      `${API_URL}/loanApplication/assessPersonnelBorrowers`,
      data,
      { headers }
    );
  }

  editPasswordStaff(data: any): Observable<any> {
    console.log('request service staff: ', data);
    return this.http.put(
      `${API_URL}` + `/staffUser/change-password/${data.staff_id}`,
      data
    );
  }

  // addLoanApplication(data: any): Observable<any> {
  //   const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  //   return this.http.post(`${API_URL}/addLoanData`, data, { headers });
  // }

  // get<T>(endpoint: string) {
  //   return this.http.get<Response<T>>(`${API_URL}/${endpoint}`)
  // }
}
