import { FetchBaseQueryMeta } from "@reduxjs/toolkit/query";
// import { Role } from "./admin/security-manager/roles";

// STATE, RTK QUERY, FORM RELATED RESOURCES
export type ModalState = {
    isOpen: boolean
}

export interface Data<T extends Record<string, any>> {
    data: {
        [K in keyof T]: T[K];
    };
}

// RTK QUERY API
export type QueryParams = {
    search?: string;
    page?: number;
    perPage?: number;
    // sortBy?: string;
    // order?: string;
    // company?: string
    // branch?: string,
    // fy?: string,
    // fy_format?: string,
}

export interface RTKApiResponse {
    data: {
        // data: { [key: string]: any } | null | [],
        data: any,
        message: string;
        statusCode: number;
        success: boolean;
    },
    meta: FetchBaseQueryMeta,
}

export type DecryptedResponse = RTKApiResponse['data']

// STATE AND ACTION PAYLOAD TYPES
// STATE SLICE TYPE
export type Company = {
    _id: string;
    code: string;
    name: string;
    address: string;
    city: string; // Assuming this is a reference to another entity
    contact: number;
    email: string;
    pan_no: string;
    tan_no: string;
    service_tax_no: string;
    tin_no: string;
    cst_no: string;
    gst_no: string;
    einvoice_username: string;
    einvoice_password: string;
    einvoice_auth_token: string;
    einvoice_token_expiry: string; // Date string in ISO format
    cha_no: string;
    cha_license_no: string;
    cin_no: string;
    bank: string; // Assuming this is a reference to another entity
    remarks: string;
    tally_name: string;
    transport_tally_name: string;
    guid: string;
    transport_guid: string;
    logo: {
        id: string,
        file_id: string,
        file_name: string,
        file_secure_url: string,
        file_url: string,
        type: string,
    } | null;
    letterhead: string;
    letterfoot: string;
    reverse_charge: boolean;
    is_deleted: boolean;
    createdAt: string;
    updatedAt: string;
    status: number;
    __v: number;
};

export type Branch = {
    _id: string;
    name: string;
    code: string; // Assuming this is a reference to another entity (Company)
    company: string; // Assuming this is a reference to another entity (Company)
    address: string;
    city: string; // Assuming this is a reference to another entity (City)
    contact: number;
    email: string;
    pan_no: string;
    tan_no: string;
    service_tax_no: string;
    tin_no: string;
    cst_no: string;
    gst_no: string;
    einvoice_username: string;
    einvoice_password: string;
    einvoice_auth_token: string;
    einvoice_token_expiry: string; // Date string in ISO format
    cha_no: string;
    cha_license_no: string;
    cin_no: string;
    bank: string; // Assuming this is a reference to another entity (Bank)
    remarks: string;
    tally_name: string;
    transport_tally_name: string;
    guid: string;
    transport_guid: string;
    logo: {
        key: string;
        url: string; // Fixed typo from `utl` to `url`
    };
    letterhead: string;
    letterfoot: string;
    reverse_charge: boolean;
    is_deleted: boolean;
    createdAt: string; // Date string in ISO format
    updatedAt: string; // Date string in ISO format
    __v: number;
};

export type CommonState = {
    companies: Company[],
    branches: Branch[],
    // roles: Role[]
}

export type GetUserCompaniesSuccessActionPayload = Pick<CommonState, "companies" | "branches">
// export type GetUserRolesSuccessActionPayload = Pick<CommonState, "roles">

export type ExportFileCredentials = {
    modelName: string,
    ids: string[],
    fileType: FileType | string,
    recipients?: string[]
    action: "download" | "email"
}
export type ExportPDFCredentials = {
    modelName: string,
    ids: string[]
}
export type ExportExcelCredentials = {
    modelName: string,
    ids: string[]
}
export type ExportCSVCredentials = {
    modelName: string,
    ids: string[]
}

export type FileType = "pdf" | "excel" | "csv"
export type FileExtension = "pdf" | "xlsx" | "csv"