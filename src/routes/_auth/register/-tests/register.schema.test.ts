import { registerSchema } from '../-schemas/register.schema';

const valid = {
  name: 'Test',
  email: 'a@b.co',
  password: 'password1',
  confirmPassword: 'password1',
};

describe('registerSchema', () => {
  it('accepts valid input', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects short passwords and mismatched confirmation with translation keys', () => {
    const short = registerSchema.safeParse({
      ...valid,
      password: 'short',
      confirmPassword: 'short',
    });
    expect(short.error?.issues[0]?.message).toBe('auth:passwordMin');
    const mismatch = registerSchema.safeParse({ ...valid, confirmPassword: 'other-pass' });
    expect(mismatch.error?.issues[0]?.message).toBe('auth:passwordMismatch');
  });
});
