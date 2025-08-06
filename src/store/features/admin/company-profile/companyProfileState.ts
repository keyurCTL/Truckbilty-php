export interface Company {
     id: number | null;
     name: string | null;
     tagline: string | null;
     riskline: string | null;
     address: string | null;
     landmark: string | null;
     city: string | null;
     district: string | null;
     pincode: string | null;
     statename: string | null;
     mobile: string | null;
     mobile1: string | null;
     mobile2: string | null;
     mobile3: string | null;
     website: string | null;
     email: string | null;
     pan_no: string | null;
     tan_no: string | null;
     gst_no: string | null;
     cin_no: string | null;
     member_id: string | null;
     bank_name: string | null;
     bank_branch: string | null;
     bank_account_no: string | null;
     bank_ifsc_code: string | null;
     isGST: number;
     logo_image: string | null;
     watermark_image: string | null;
     letterhead: string | null;
     letterfoot: string | null;
     status: number | null;
}

export interface CompanyProfileState {
     company: Company | null;
     isImageUpdated: boolean;
}