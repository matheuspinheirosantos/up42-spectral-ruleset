import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('SHOULD declare enum values using UPPER_SNAKE_CASE format [240]', () => {
  test('should report warning when x-extensible-enum values are not UPPER_SNAKE_CASE', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.components.schemas.Example.properties.xenum['x-extensible-enum'] = ['FOO-BAR', 'bar', 'BAZ_CORRECT'];
    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'should-declare-enum-values-using-upper-snake-case-format',
        message: 'Enum values should be in UPPER_SNAKE_CASE format',
        severity: DiagnosticSeverity.Warning,
      }),
      expect.objectContaining({
        code: 'should-declare-enum-values-using-upper-snake-case-format',
        message: 'Enum values should be in UPPER_SNAKE_CASE format',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });
  test('should report warning when enum values are not UPPER_SNAKE_CASE', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.components.schemas.Example.properties.enum = {
      type: 'string',
      enum: ['FOO-BAR', 'bar', 'BAZ_CORRECT'],
    };
    const result = await lint(openApi);
    const filtered = result.filter((r) => r.code === 'should-declare-enum-values-using-upper-snake-case-format');
    expect(filtered).toEqual([
      expect.objectContaining({
        code: 'should-declare-enum-values-using-upper-snake-case-format',
        message: 'Enum values should be in UPPER_SNAKE_CASE format',
        severity: DiagnosticSeverity.Warning,
      }),
      expect.objectContaining({
        code: 'should-declare-enum-values-using-upper-snake-case-format',
        message: 'Enum values should be in UPPER_SNAKE_CASE format',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });
});
