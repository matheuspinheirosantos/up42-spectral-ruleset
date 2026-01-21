import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('MUST use normalized paths without empty path segments and trailing slashes [136]', () => {
  test('should report error when path contains empty segment', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/some//example'] = { ...openApi.paths['/v2/example'] };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'must-use-normalized-paths-without-empty-path-segments');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'must-use-normalized-paths-without-empty-path-segments',
        message: 'Empty path segments are not allowed',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
  test('should report error when path has trailing slash', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/foo/'] = { ...openApi.paths['/v2/example'] };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'must-use-normalized-paths-without-trailing-slash');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'must-use-normalized-paths-without-trailing-slash',
        message: 'Path with trailing slash is not allowed',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
});
