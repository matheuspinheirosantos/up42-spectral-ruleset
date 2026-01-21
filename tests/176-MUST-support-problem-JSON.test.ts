import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('MUST support problem JSON [176]', () => {
  test('should report error when 4xx response is not application/problem+json', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/example'].get.responses['404'].content = {
      'application/json': openApi.paths['/v2/example'].get.responses['404'].content['application/problem+json'],
    };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'must-use-problem-json-for-errors');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'must-use-problem-json-for-errors',
        message: 'Error response must be application/problem+json',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
  test('should report error when 5xx response is not application/problem+json', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/example'].patch.responses['500'].content = {
      'application/json': openApi.paths['/v2/example'].patch.responses['500'].content['application/problem+json'],
    };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'must-use-problem-json-for-errors');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'must-use-problem-json-for-errors',
        message: 'Error response must be application/problem+json',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
  test('should report error when problem+json has invalid schema', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/example'].patch.responses['500'].content['application/problem+json'].schema = {
      type: 'object',
    };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'must-use-valid-problem-json-schema');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'must-use-valid-problem-json-schema',
        message: "Problem json must have property 'type' with type 'string' and format 'uri'",
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });

  test('should pass when custom problem extends valid Problem schema', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');

    // define custom problem extending problem json
    openApi.components.schemas['CustomValidationProblem'] = {
      allOf: [
        { $ref: '#/components/schemas/Problem' },
        {
          type: 'object',
          required: ['title', 'status', 'detail', 'validationError'],
          properties: {
            validationError: { type: 'string' },
          },
        },
      ],
    };

    openApi.paths['/v2/example'].get.responses['400'] = {
      description: 'bad request',
      content: {
        'application/problem+json': {
          schema: {
            $ref: '#/components/schemas/CustomValidationProblem',
          },
        },
      },
    };

    const result = await lint(openApi);
    const filtered = result.filter((r) => 
      r.code === 'must-use-problem-json-for-errors' || 
      r.code === 'must-use-valid-problem-json-schema'
    );
    expect(filtered).toHaveLength(0);
  });
});
