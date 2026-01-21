import { DiagnosticSeverity } from '@stoplight/types';
import { lint, loadOpenApiSpec, OpenApiSpec } from './helpers';

function addResponseContent(openApiSpec: OpenApiSpec, contentType: string): OpenApiSpec {
  const updatedSpec = { ...openApiSpec };
  updatedSpec.paths['/v2/example'] ??= {};
  updatedSpec.paths['/v2/example'].get ??= {};
  updatedSpec.paths['/v2/example'].get.responses ??= {};
  updatedSpec.paths['/v2/example'].get.responses['200'] ??= {};
  updatedSpec.paths['/v2/example'].get.responses['200'].content ??= {};

  updatedSpec.paths['/v2/example'].get.responses['200'].content[contentType] = {
    schema: {
      type: 'array',
    },
  };

  return updatedSpec;
}

describe('MUST always return JSON objects as top-level data structures [110]', () => {
  test('should report error when json response has array as top-level data structure', async () => {
    let openApiSpec = await loadOpenApiSpec('base-openapi.yml');
    openApiSpec = addResponseContent(openApiSpec, 'application/json');

    const lintResult = await lint(openApiSpec);

    expect(lintResult).toEqual([
      expect.objectContaining({
        code: 'must-always-return-json-objects-as-top-level-data-structures',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });

  test('should report error when custom json content type has array as top-level data structure', async () => {
    let openApiSpec = await loadOpenApiSpec('base-openapi.yml');
    openApiSpec = addResponseContent(openApiSpec, 'application/x.zalando.cart+json;version=2');

    const lintResult = await lint(openApiSpec);

    expect(lintResult).toEqual([
      expect.objectContaining({
        code: 'must-always-return-json-objects-as-top-level-data-structures',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });

  test('should ignore validation when content type is non-JSON', async () => {
    let openApiSpec = await loadOpenApiSpec('base-openapi.yml');
    openApiSpec = addResponseContent(openApiSpec, 'application/pdf');

    const lintResult = await lint(openApiSpec);

    expect(lintResult).toEqual([
      expect.objectContaining({
        code: 'should-prefer-standard-media-type-names',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });

  test('should report error when top-level data structure has no type', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.components.schemas.Example = {};
    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'must-always-return-json-objects-as-top-level-data-structures',
        message: 'Top-level data structure must be an object',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
  test('should report error when top-level data structure is an array', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.components.schemas.Example = {
      type: 'array',
    };
    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'must-always-return-json-objects-as-top-level-data-structures',
        message: 'Top-level data structure must be an object',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
  test('should handle anyOf correctly when combining object and array types', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.components.schemas.Example = {
      description: 'fooooo',
      anyOf: [
        {
          $ref: '#/components/schemas/Problem', // type: object
        },
      ],
    };
    const result = await lint(openApi);
    expect(result).toEqual([]);
    openApi.components.schemas.Example = {
      anyOf: [
        {
          type: 'array',
        },
        {
          $ref: '#/components/schemas/Problem', // type: object
        },
      ],
    };
    const result2 = await lint(openApi);
    expect(result2).toEqual([
      expect.objectContaining({
        code: 'must-always-return-json-objects-as-top-level-data-structures',
        message: 'Top-level data structure must be an object',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
  test('should report error when top-level data structure is a map', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.components.schemas.Example = {
      type: 'object',
      additionalProperties: {
        type: 'integer',
      },
    };
    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'must-always-return-json-objects-as-top-level-data-structures',
        message: 'Top-level data structure must be an object',
        severity: DiagnosticSeverity.Error,
      }),
    ]);
  });
});
