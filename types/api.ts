export class ApiError extends Error {
  code?: string | number;
  details?: any;

  constructor({ message, code, details }: { message: string; code?: string | number; details?: any }) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.details = details;
  }
}

export interface UsePaginatedApiOptions<T> {
  initialLimit?: number;
  apiCall: (limit: number, offset: number) => Promise<T[]>;
}

export interface UsePaginatedApiReturn<T> {
  data: T[];
  loading: boolean;
  loadingMore: boolean;
  error: ApiError | null;
  hasMore: boolean;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
}