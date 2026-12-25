import Axios from 'axios';
import { env } from '@/env';

/** The one axios instance. Base URL, headers and interceptors (a token, a refresh) belong here only. */
export const axios = Axios.create({
  baseURL: env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
