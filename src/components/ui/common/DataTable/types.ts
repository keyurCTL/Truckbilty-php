import { ComponentType, Dispatch, SetStateAction } from "react";
import { QueryParams } from "../../../../types/common";

export interface TableColumn<T> {
    key: keyof T | 'action' | any; // Allow 'action' as a special case key
    label: string;
    sortable?: boolean;
    customRender?: (row: T) => React.ReactNode;
}

type BulkActionOptions = {
    modelName: string;
    allowSendEmail?: boolean,
    allowPDFExport?: boolean,
    allowExelExport?: boolean,
    allowCSVExport?: boolean,
}

export interface TableProps<T> {
    title?: string;
    data: T[];
    isLoading: boolean;
    isLoadingBulkAction?: boolean;
    columns: TableColumn<T>[];
    pageSizeOptions?: number[];
    defaultPageSize?: number;
    totalCount: number;
    params: QueryParams;
    bulkActionItems?: string[];
    bulkActionOptions?: BulkActionOptions;
    onBulkActionItemsChange?: Dispatch<SetStateAction<string[]>>;
    onBulkAction?: () => Promise<void>;
    onSearch?: (query: string) => void;
    onSort?: (columnKey: keyof T, order: 'asc' | 'desc') => void;
    onParamsChange: Dispatch<SetStateAction<QueryParams>>
}