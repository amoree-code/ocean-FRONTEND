export interface User {
  id: string;
  name: string;
  email: string;
  /** Role names as plain strings; the vocabulary lives in app/config/roles.ts. */
  roles: string[];
}
