import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('MUST use standard formats for date and time properties [169]', () => {
  test('should pass when date-time property has an example', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    const result = await lint(openApi);
    expect(result).toEqual([]);
  });

  test('should report warning when date-time property lacks an example', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    delete openApi.paths['/v2/example'].patch.requestBody.content['application/json'].schema.properties.rule169.example;
    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'must-use-standard-formats-for-date-and-time-properties-example',
        message: 'You should provide an example for rule169.example',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });

  test('should report warning when nested date-time property lacks an example', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');

    openApi.paths['/v2/example'].patch.requestBody.content['application/json'].schema.properties = {
      ...openApi.paths['/v2/example'].patch.requestBody.content['application/json'].schema.properties,
      rule169nested: {
        type: 'object',
        properties: {
          second: {
            type: 'string',
            format: 'date-time',
          },
        },
      },
    };

    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'must-use-standard-formats-for-date-and-time-properties-example',
        message: 'You should provide an example for second.example',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });

  test.each(['date-time', 'date', 'time', 'duration', 'period'])(
    'should report warning when %s format property lacks an example',
    async (format) => {
      const openApi = await loadOpenApiSpec('base-openapi.yml');

      openApi.paths['/v2/example'].patch.requestBody.content['application/json'].schema.properties = {
        ...openApi.paths['/v2/example'].patch.requestBody.content['application/json'].schema.properties,
        rule169format: {
          type: 'string',
          format,
        },
      };

      const result = await lint(openApi);
      expect(result).toEqual([
        expect.objectContaining({
          code: 'must-use-standard-formats-for-date-and-time-properties-example',
          message: 'You should provide an example for rule169format.example',
          severity: DiagnosticSeverity.Warning,
        }),
      ]);
    },
  );

  test('should report warning when date-time example is not in UTC format', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/example'].patch.requestBody.content['application/json'].schema.properties.rule169.example =
      '2015-05-28T14:07:17+00:00';
    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'must-use-standard-formats-for-date-and-time-properties-utc',
        message: 'You should UTC for example',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });
});
