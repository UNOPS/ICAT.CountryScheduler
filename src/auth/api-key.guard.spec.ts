import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { ApiKeyGuard } from './api-key.guard';
import { IS_PUBLIC_KEY } from './public.decorator';

describe('ApiKeyGuard', () => {
  const env = process.env;
  let reflector: Reflector;
  let guard: ApiKeyGuard;

  const contextWith = (headers: Record<string, string> = {}) =>
    ({
      getHandler: () => function handler() {},
      getClass: () => class Controller {},
      switchToHttp: () => ({ getRequest: () => ({ headers }) }),
    } as unknown as ExecutionContext);

  beforeEach(() => {
    process.env = { ...env, PMU_SYNC_API_KEY: 'sync-key' };
    reflector = new Reflector();
    guard = new ApiKeyGuard(reflector);
  });

  afterEach(() => jest.restoreAllMocks());
  afterAll(() => {
    process.env = env;
  });

  it('lets @Public() routes through without a key', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) => key === IS_PUBLIC_KEY);
    expect(guard.canActivate(contextWith())).toBe(true);
  });

  it('accepts the sync key on other routes', () => {
    expect(guard.canActivate(contextWith({ 'api-key': 'sync-key' }))).toBe(true);
  });

  it('rejects a missing or wrong key with 401', () => {
    expect(() => guard.canActivate(contextWith())).toThrow(UnauthorizedException);
    expect(() => guard.canActivate(contextWith({ 'api-key': 'wrong' }))).toThrow(UnauthorizedException);
  });
});
