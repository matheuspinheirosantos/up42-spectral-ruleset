import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('MUST use lowercase separate words with hyphens for path segments [129]', () => {
  test('should report error when path segment contains uppercase characters', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/very-Wrong-example'] = { ...openApi.paths['/v2/example'] };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'must-use-lowercase-with-hypens-for-path-segements');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'must-use-lowercase-with-hypens-for-path-segements',
        message: 'Path segments have to be lowercase separate words with hyphens',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
  test('should report error when path segment contains underscore characters', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/very_wrong_example'] = { ...openApi.paths['/v2/example'] };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'must-use-lowercase-with-hypens-for-path-segements');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'must-use-lowercase-with-hypens-for-path-segements',
        message: 'Path segments have to be lowercase separate words with hyphens',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
  test('should pass when path parameters have non-hyphenated names', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/very-correct-example/{paths_paramsDontMatter}/foo-bar'] = { ...openApi.paths['/v2/example'] };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'must-use-lowercase-with-hypens-for-path-segements');
    expect(filtered).toHaveLength(0);
  });
});
