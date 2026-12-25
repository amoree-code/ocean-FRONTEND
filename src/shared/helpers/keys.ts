/**
 * Every React Query key in the app, in one place. Nothing inlines a key string: a list and the
 * mutations that invalidate it must agree, and that only works if they read the same constant.
 */
export const keysQuery = {
  ListExample: 'example',
} as const;
