export interface Transaction {
  transaction_id: string;
  user_id: string;
  amount: number;
  timestamp: string;
  device_id: string;
  risk_flag?: string | null;
  rule_triggered?: string | null;
}

export interface Dashboard {
  total_transactions: number;
  flagged_transactions: number;
  high_risk: number;
  suspicious: number;
}

export interface Pagination {
  total: number;
  perPage: number;
  page: number;
  lastPage: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: Pagination;
}

export interface CsvImportResult {
  message: string;
  imported: number;
  skipped: number;
}