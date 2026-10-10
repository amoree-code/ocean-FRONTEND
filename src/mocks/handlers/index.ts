import { authHandlers } from './auth';
import { itemHandlers } from './items';

export const handlers = [...authHandlers, ...itemHandlers];
