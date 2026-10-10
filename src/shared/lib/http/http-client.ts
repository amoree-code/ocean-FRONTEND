import axios from 'axios';
import { tokenStore } from '../tokens/token-store';
import { apiConfig } from './api-config';
import { installAuthInterceptor } from './auth-interceptor';

export const httpClient = axios.create({
  baseURL: apiConfig.baseURL,
  withCredentials: true,
});

let authFailureHandler: () => void = () => {};

/** The app wires what "session lost" means (clear cache, go to login). */
export function setAuthFailureHandler(handler: () => void) {
  authFailureHandler = handler;
}

installAuthInterceptor(httpClient, tokenStore, () => authFailureHandler());
