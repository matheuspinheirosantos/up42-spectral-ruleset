import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('SHOULD limit number of sub-resource levels [147]', () => {
  test('should report warning when sub-resource levels exceed 3', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/example/foo/bar/baz/boo'] = openApi.paths['/v2/example'];
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'should-limit-number-of-sub-resource-levels');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'should-limit-number-of-sub-resource-levels',
        message: 'Sub-resource levels should by <= 3',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });
  test('should pass when path parameters reduce effective sub-resource levels', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    // /v2/example/{id}/foo/{foo-id}/bar = 3 sub-resource levels (within limit)
    openApi.paths['/v2/example/{id}/foo/{foo-id}/bar'] = openApi.paths['/v2/example'];
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'should-limit-number-of-sub-resource-levels');
    expect(filtered).toHaveLength(0);
  });
});
