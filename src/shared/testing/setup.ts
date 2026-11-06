import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeAll } from 'vitest';
import { initI18n } from '@/shared/i18n/i18n';

beforeAll(initI18n);
afterEach(cleanup);
