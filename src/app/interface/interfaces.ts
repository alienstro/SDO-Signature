 export interface LoanApplication {
    application_id: number;
    applicant_id: number;
    application_date: Date;
    amount: number;
    loan_type: string;
    is_approved_osds: string;
    is_approved_accounting: string;
    is_qualified: string;
}

export interface LoanDetails {
    loan_details_id: number;          
    loan_amount: number;             
    type_of_loan: string;           
    term: number;                    
    loan_application_number: number;
    purpose: string;                  
    borrowers_agreement: string;
    co_makers_agreement: string;  
    applicant_id: number;           
    application_id: number;       
    last_name: string;
    first_name: string;
    middle_name: string;
    date_submitted: Date;
}

export interface MergedLoanApplicationDetails {
    loan_details_id: number;          
    loan_amount: number;             
    type_of_loan: string;           
    term: number;                    
    loan_application_number: number;
    purpose: string;                  
    borrowers_agreement: string;
    co_makers_agreement: string;  
    last_name: string;
    first_name: string;
    middle_name: string;
    date_submitted: Date;
    application_id: number;
    applicant_id: number;
    application_date: Date;
    amount: number;
    loan_type: string;
    is_approved_osds: string;
    is_approved_accounting: string;
    is_qualified: string;
}

export interface CoMakersInformation {
    co_makers_id: number;         
    co_last_name: string;               
    co_first_name: string;           
    co_middle_initial: string;         
    co_region: string;           
    co_province: string;                
    co_city: string;                       
    co_barangay: string;              
    co_street: string;                  
    co_zipcode: number;                    
    co_employee_number: number;         
    co_employment_status: string;     
    co_date_of_birth: string;              
    co_age: number;                      
    co_office: string;            
    co_monthly_salary: number;        
    co_office_tel_number: string;       
    co_years_in_service: number;         
    co_mobile_number: string;           
    co_applicant_id: number;      
    co_application_id: number;            
}

export interface BorrowersInformation {
    borrowers_id: number;             
    last_name: string;               
    first_name: string;           
    middle_initial: string;      
    region: string;                 
    province: string;                 
    city: string;                    
    barangay: string;                
    street: string;                   
    zipcode: number;                 
    employee_number: number;           
    employment_status: string;        
    date_of_birth: string;            
    age: number;                       
    office: string;                   
    monthly_salary: number;             
    office_tel_number: string;          
    years_in_service: number;        
    mobile_number: string;            
    applicant_id: number;             
    application_id: number;             
}

export interface Staff {
    staff_id: number;
    first_name: string;
    middle_name: string;
    last_name: string;
    ext_name: string;
    email: string;
    password: string;
    department_id: number;
}


