import { isValidApiKey } from './api-key.util';

describe('isValidApiKey', () => {
  const env = process.env;
  const req = (value?: string | string[]) => ({
    headers: value === undefined ? {} : { 'api-key': value },
  });

  beforeEach(() => {
    process.env = { ...env, PMU_SYNC_API_KEY: 'current-key', PMU_SYNC_API_KEY_PREVIOUS: 'old-key' };
  });

  afterAll(() => {
    process.env = env;
  });

  it('accepts the current and the previous key', () => {
    expect(isValidApiKey(req('current-key'))).toBe(true);
    expect(isValidApiKey(req('old-key'))).toBe(true);
  });

  it.each([
    ['a wrong key', 'nope'],
    ['a prefix of a key', 'current'],
    ['a longer value', 'current-key-and-more'],
    ['an empty header', ''],
    ['a repeated header', ['current-key', 'current-key']],
    ['no header', undefined],
  ])('rejects %s', (_label, value) => {
    expect(isValidApiKey(req(value as string | string[] | undefined))).toBe(false);
  });

  it('ignores an unset previous key', () => {
    delete process.env.PMU_SYNC_API_KEY_PREVIOUS;
    expect(isValidApiKey(req(''))).toBe(false);
    expect(isValidApiKey(req('old-key'))).toBe(false);
    expect(isValidApiKey(req('current-key'))).toBe(true);
  });

  it('rejects everything when no key is configured', () => {
    delete process.env.PMU_SYNC_API_KEY;
    delete process.env.PMU_SYNC_API_KEY_PREVIOUS;
    expect(isValidApiKey(req('anything'))).toBe(false);
  });
});
