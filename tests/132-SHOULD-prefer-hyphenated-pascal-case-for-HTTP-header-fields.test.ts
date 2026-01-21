import { DiagnosticSeverity } from '@stoplight/types';
import { loadOpenApiSpec, lint } from './helpers';

describe('SHOULD prefer hyphenated-pascal-case for HTTP header fields [132]', () => {
  test('should report warning when header parameter is not Hyphenated-Pascal-Case', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.paths['/v2/example'].get.parameters[2].name = 'InvalidHeaderParamName';
    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'should-use-hyphenated-pascal-case-for-header-parameters',
        message: 'Header parameters should be Hyphenated-Pascal-Case',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });
  test('should report warning when referenced header parameter is not Hyphenated-Pascal-Case', async () => {
    const openApi = await loadOpenApiSpec('base-openapi.yml');
    openApi.components.parameters.HeaderParamComponent.name = 'InvalidHeaderParamName';
    const result = await lint(openApi);
    expect(result).toEqual([
      expect.objectContaining({
        code: 'should-use-hyphenated-pascal-case-for-header-parameters',
        message: 'Header parameters should be Hyphenated-Pascal-Case',
        severity: DiagnosticSeverity.Warning,
      }),
    ]);
  });
});
