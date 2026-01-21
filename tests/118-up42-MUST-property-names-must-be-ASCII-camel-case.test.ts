import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('UP42: MUST property names must be ASCII camelCase [118-up42]', () => {
  test('should report error when response schema has snake_case property names', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        patch: {
          responses: {
            '200': {
              content: {
                'application/json': {
                  schema: {
                    properties: {
                      companyName: { properties: { postal_code: {} } },
                    },
                  },
                },
              },
            },
            default: {},
          },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-camel-case-for-property-names');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'up42-must-use-camel-case-for-property-names',
        message: 'Property name has to be ASCII camelCase',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });

  test('should report error when response schema has PascalCase property names', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        patch: {
          responses: {
            '200': {
              content: {
                'application/json': {
                  schema: {
                    properties: {
                      foo: { properties: { CompanyName: {} } },
                    },
                  },
                },
              },
            },
            default: {},
          },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-camel-case-for-property-names');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'up42-must-use-camel-case-for-property-names',
        message: 'Property name has to be ASCII camelCase',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });

  test('should report error when requestBody schema has snake_case property names', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        patch: {
          requestBody: {
            content: {
              'application/json': {
                schema: {
                  properties: {
                    companyName: { properties: { postal_code: {} } },
                  },
                },
              },
            },
          },
          responses: { '200': {}, default: {} },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-camel-case-for-property-names');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'up42-must-use-camel-case-for-property-names',
        message: 'Property name has to be ASCII camelCase',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });

  test('should pass when property names are in camelCase', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths = {
      '/v2/example': {
        patch: {
          responses: {
            '200': {
              content: {
                'application/json': {
                  schema: {
                    properties: {
                      companyName: { type: 'string' },
                      postalCode: { type: 'string' },
                      accountId: { type: 'string' },
                    },
                  },
                },
              },
            },
            default: {},
          },
        },
      },
    };
    const result = await lint(openApi, 'up42');
    const filtered = result.filter((r) => r.code === 'up42-must-use-camel-case-for-property-names');
    expect(filtered).toHaveLength(0);
  });
});
