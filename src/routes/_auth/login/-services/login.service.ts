import { apiConfig } from '@/shared/lib/http/api-config';
import { httpClient } from '@/shared/lib/http/http-client';
import type { LoginInput } from '../-schemas/login.schema';

export async function login(input: LoginInput): Promise<{ accessToken: string }> {
  const response = await httpClient.post<{ accessToken: string }>(apiConfig.auth.login, input);
  return response.data;
}
