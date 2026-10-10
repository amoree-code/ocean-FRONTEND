import { apiConfig } from '@/shared/lib/http/api-config';
import { httpClient } from '@/shared/lib/http/http-client';
import type { RegisterInput } from '../-schemas/register.schema';

export async function register(input: RegisterInput): Promise<{ accessToken: string }> {
  const { name, email, password } = input;
  const response = await httpClient.post<{ accessToken: string }>(apiConfig.auth.register, {
    name,
    email,
    password,
  });
  return response.data;
}
