import { errorMessages } from './error-messages';

export type ApiErrorCode =
  | 'network'
  | 'timeout'
  | 'canceled'
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'conflict'
  | 'validation'
  | 'rate_limited'
  | 'server'
  | 'unknown';

/** The only error type services and queries throw. Build one with `toApiError`. */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status?: number;
  /** Field -> message, when the backend reports validation problems. */
  readonly fieldErrors?: Record<string, string>;
  /** Backend request id, when it sends one: useful in support requests. */
  readonly requestId?: string;

  constructor(init: {
    code: ApiErrorCode;
    status?: number;
    fieldErrors?: Record<string, string>;
    requestId?: string;
  }) {
    super(errorMessages[init.code]);
    this.name = 'ApiError';
    this.code = init.code;
    this.status = init.status;
    this.fieldErrors = init.fieldErrors;
    this.requestId = init.requestId;
  }

  /** Worth trying again: the same request may succeed. Client mistakes never will. */
  get retryable() {
    return this.code === 'network' || this.code === 'timeout' || this.code === 'server';
  }
}
