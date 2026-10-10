import { apiConfig } from '../http/api-config';
import { httpClient } from '../http/http-client';
import { tokenStore } from '../tokens/token-store';

/** Best-effort server logout, then always drop the local token. */
export async function logout() {
  try {
    await httpClient.post(apiConfig.auth.logout);
  } catch {
    // the local session is cleared regardless
  } finally {
    tokenStore.clear();
  }
}
