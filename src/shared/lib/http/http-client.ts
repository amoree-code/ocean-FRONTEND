import axios from 'axios';
import { apiConfig } from './api-config';
import { toApiError } from './normalize-error';

export const httpClient = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeoutMs,
});

// Every failure leaves the client as an ApiError, so callers never inspect axios errors.
// Auth is project-specific: add a request interceptor here for tokens, and handle
// "unauthorized" in the HTTP error handler wired in main.tsx.
httpClient.interceptors.response.use(undefined, (error: unknown) =>
  Promise.reject(toApiError(error)),
);
