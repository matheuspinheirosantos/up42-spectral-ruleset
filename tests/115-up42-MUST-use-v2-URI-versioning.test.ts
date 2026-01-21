import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('UP42: MUST use /v2 URI versioning [115-up42]', () => {
  test('should pass when path starts with /v2/ prefix', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        get: { responses: { '200': {}, default: {} } },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-v2-uri-versioning');
    expect(filtered).toHaveLength(0);
  });

  test('should pass when nested path starts with /v2/ prefix', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/collections/items': {
        get: { responses: { '200': {}, default: {} } },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-v2-uri-versioning');
    expect(filtered).toHaveLength(0);
  });

  test('should report error when path does not have /v2/ prefix', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/collections': {
        get: { responses: { '200': {}, default: {} } },
      },
    };
    const result = await lint(openApi, 'up42');
    expect(result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'up42-must-use-v2-uri-versioning',
          message: 'Path must start with /v2/ versioning prefix',
          severity: DiagnosticSeverity.Error,
        }),
      ]),
    );
  });

  test('should report error when path uses /v1/ versioning', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v1/example': {
        get: { responses: { '200': {}, default: {} } },
      },
    };
    const result = await lint(openApi, 'up42');
    expect(result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'up42-must-use-v2-uri-versioning',
          message: 'Path must start with /v2/ versioning prefix',
          severity: DiagnosticSeverity.Error,
        }),
      ]),
    );
  });

  test('should report error when path uses /v3/ versioning', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v3/example': {
        get: { responses: { '200': {}, default: {} } },
      },
    };
    const result = await lint(openApi, 'up42');
    expect(result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'up42-must-use-v2-uri-versioning',
          message: 'Path must start with /v2/ versioning prefix',
          severity: DiagnosticSeverity.Error,
        }),
      ]),
    );
  });

  test('should report error when path contains multiple versions', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example/v1': {
        get: { responses: { '200': {}, default: {} } },
      },
    };
    const result = await lint(openApi, 'up42');
    expect(result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'up42-must-use-v2-uri-versioning',
          message: 'Path must start with /v2/ versioning prefix',
          severity: DiagnosticSeverity.Error,
        }),
      ]),
    );
  });
});
