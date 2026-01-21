import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('SHOULD not use /api as base path [135]', () => {
  test('should report warning when path starts with /api', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/api/v2/example'] = { ...openApi.paths['/v2/example'] };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'should-not-use-api-as-base-path');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'should-not-use-api-as-base-path',
        message: 'Path should not start with /api',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });
});
