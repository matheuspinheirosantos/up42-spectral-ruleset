import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('SHOULD limit number of resource types [146]', () => {
  test('should report warning when more than 8 resource types are defined', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    // Note: Since UP42 requires /v2/ prefix, all paths have the same first segment (v2)
    // This test creates paths without /v2 to test the resource types rule
    // The v2 versioning error is filtered out
    openApi.paths['/lorem'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/ipsum'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/dolor'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/sit'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/amet'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/consectetur'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/adipiscing'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/elit'] = { ...openApi.paths['/v2/example'] };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'should-limit-number-of-resource-types');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'should-limit-number-of-resource-types',
        message: 'More than 8 resource types found',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });
  test('should pass when paths are sub-resources under same resource type', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    // All these are sub-resources under /v2/lorem, so only one resource type
    openApi.paths['/v2/lorem/ipsum'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/dolor'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/sit'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/amet'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/consectetur'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/adipiscing'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/elit'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/sed'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/eget'] = { ...openApi.paths['/v2/example'] };
    openApi.paths['/v2/lorem/tincidunt'] = { ...openApi.paths['/v2/example'] };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'should-limit-number-of-resource-types');
    expect(filtered).toHaveLength(0);
  });
});
