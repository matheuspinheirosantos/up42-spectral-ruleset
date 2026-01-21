import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('UP42: MUST use camelCase for query parameters [130-up42]', () => {
  test('should report error when query parameter uses snake_case', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        get: {
          parameters: [{ name: 'account_id', in: 'query', schema: { type: 'string' } }],
          responses: { '200': {}, default: {} },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-camel-case-for-query-parameters');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'up42-must-use-camel-case-for-query-parameters',
        message: 'Query parameter name has to be ASCII camelCase',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });

  test('should report error when query parameter uses PascalCase', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        get: {
          parameters: [{ name: 'AccountId', in: 'query', schema: { type: 'string' } }],
          responses: { '200': {}, default: {} },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-camel-case-for-query-parameters');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'up42-must-use-camel-case-for-query-parameters',
        message: 'Query parameter name has to be ASCII camelCase',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });

  test('should pass when query parameter uses camelCase', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        get: {
          parameters: [{ name: 'accountId', in: 'query', schema: { type: 'string' } }],
          responses: { '200': {}, default: {} },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-camel-case-for-query-parameters');
    expect(filtered).toHaveLength(0);
  });

  test('should pass when query parameter uses camelCase with numbers', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        get: {
          parameters: [{ name: 'page2Size', in: 'query', schema: { type: 'integer' } }],
          responses: { '200': {}, default: {} },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-camel-case-for-query-parameters');
    expect(filtered).toHaveLength(0);
  });
});
